import { useEffect, useState } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import Panel from "./pages/Panel";
import Landing from "./pages/Landing";
import {Loader2} from "lucide-react";
import { logOut } from "./services/authService";
import {useAuthState} from "./store/useAuthStore"

function App() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { checkAuth, authUser, isCheckAuthUser, signup, isSigningUp } = useAuthState();

  useEffect(() => {
    checkAuth();
  }, [checkAuth])

  // Read credentials at submission so the password stays out of component state.
  function handleSignup(event) {
    event.preventDefault();
    signup(Object.fromEntries(new FormData(event.currentTarget)));
  }

  // Clear the client session after the server clears the session cookie.
  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await logOut();
      useAuthState.setState({ authUser: null });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to log out.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (isCheckAuthUser && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#050a05]">
        <Loader2 className='size-10 text-emerald-500 animate-spin' />
        <span className="ml-2 text-emerald-500 font-semibold">Verifying session...</span>
      </div>
    )
  }

  // Session restoration nests the role, while login and signup return usertype.
  const role = authUser?.user?.role ?? authUser?.usertype;

  return (
    <>
      <Toaster toastOptions={{
          duration: 4000,
        }}
        position="top-center"
        reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={authUser ? <Navigate to="/panel" replace /> : (
          <main className="auth-page">
            <Navigation />
            <Outlet />
          </main>
        )}>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm onSubmit={handleSignup} pending={isSigningUp} />} />
        </Route>
        <Route path="/panel" element={authUser ? (
          <Panel
            role={role}
            onLogout={handleLogout}
            pending={isLoggingOut}
          />
        ) : <Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
