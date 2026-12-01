import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import useMockAuthentication from "./hooks/useMockAuthentication";

// Coordinates route-based authentication pages and the temporary client-side session.
function App() {
  const { isLoggedIn, logIn, logOut } = useMockAuthentication();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event) => {
    event.preventDefault();
    logIn();
    navigate("/dashboard");
  };

  const handleLogout = () => {
    logOut();
    navigate("/login");
  };

  const renderAuthenticationPage = (form) => (
    <main className="auth-page">
      <Navigation>
        <span className="status">
          <span aria-hidden="true">●</span> React frontend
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
          isLoggedIn ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" state={{ from: location }} replace />
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
