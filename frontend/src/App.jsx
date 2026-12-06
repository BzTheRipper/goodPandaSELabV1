import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import { checkSession, logIn, logOut, signUp } from "./services/authService";

function App() {
  const navigate = useNavigate();
  const [session, setSession] = useState(undefined);
  const [pending, setPending] = useState(false);

  // Restore the cookie session without overwriting a newer login or logout.
  useEffect(() => {
    const controller = new AbortController();
    const restoreSession = (user) => {
      if (!controller.signal.aborted) {
        setSession((current) => current === undefined ? user : current);
      }
    };

    checkSession(controller.signal).then(restoreSession).catch(() => restoreSession(null));
    return () => controller.abort();
  }, []);

  async function handleAuthenticationSubmit(event, authenticate, errorMessage) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);

    try {
      const user = await authenticate(fields);
      setSession({ role: user.usertype });
      toast.success(user.message);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || errorMessage);
    } finally {
      setPending(false);
    }
  }

  async function handleLogout() {
    setPending(true);
    try {
      await logOut();
      setSession(null);
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to log out.");
    } finally {
      setPending(false);
    }
  }

  // Both authentication routes share the public page layout.
  function renderAuthenticationPage(form) {
    return (
      <main className="auth-page">
        <Navigation />
        {form}
      </main>
    );
  }

  function renderDashboard() {
    if (session === undefined) {
      return (
        <main className="auth-page">
          <p role="status">Checking your session…</p>
        </main>
      );
    }

    if (!session) {
      return <Navigate to="/login" replace />;
    }

    return <Dashboard role={session.role} onLogout={handleLogout} pending={pending} />;
  }

  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={renderAuthenticationPage(
            <LoginForm
              pending={pending}
              onSubmit={(event) => handleAuthenticationSubmit(event, logIn, "Unable to log in.")}
            />,
          )}
        />
        <Route
          path="/signup"
          element={renderAuthenticationPage(
            <SignupForm
              pending={pending}
              onSubmit={(event) => handleAuthenticationSubmit(event, signUp, "Unable to sign up.")}
            />,
          )}
        />
        <Route path="/dashboard" element={renderDashboard()} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
