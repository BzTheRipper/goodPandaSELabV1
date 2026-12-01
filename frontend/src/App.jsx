import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import useMockAuthentication from "./hooks/useMockAuthentication";

// Coordinates route-based authentication pages and the temporary client-side session.
function App() {
  const { isLoggedIn, role, logIn, logOut } = useMockAuthentication();
  const navigate = useNavigate();
  const location = useLocation();

  // Completes the temporary client-side authentication flow and redirects to the dashboard.
  const handleSubmit = (event) => {
    event.preventDefault();
    logIn(new FormData(event.currentTarget).get("role"));
    navigate("/dashboard");
  };

  // Clears the temporary session and returns the user to the login page.
  const handleLogout = () => {
    logOut();
    navigate("/login");
  };

  // Wraps either authentication form in the shared public-page layout.
  const renderAuthenticationPage = (form) => (
    <main className="auth-page">
      <Navigation>
        <span className="status">
          <span aria-hidden="true">●</span>
        </span>
      </Navigation>
      {form}
    </main>
  );

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />} />
      <Route
        path="/login"
        element={renderAuthenticationPage(
          <LoginForm onSubmit={handleSubmit} onSwitch={() => navigate("/signup")} />,
        )}
      />
      <Route
        path="/signup"
        element={renderAuthenticationPage(
          <SignupForm onSubmit={handleSubmit} onSwitch={() => navigate("/login")} />,
        )}
      />
      <Route
        path="/dashboard"
        element={
          isLoggedIn ? <Dashboard role={role} onLogout={handleLogout} /> : <Navigate to="/login" state={{ from: location }} replace />
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
