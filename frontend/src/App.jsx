// App.jsx
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import useMockAuthentication from "./hooks/useMockAuthentication";
import axios from 'axios';

// Coordinates route-based authentication pages and the temporary client-side session.
function App() {
  const { isLoggedIn, role, logIn, logOut } = useMockAuthentication();
  const navigate = useNavigate();
  const location = useLocation();

  // Completes the temporary client-side authentication flow and redirects to the dashboard.
  const handleSignupSubmit = (event) => {
    try {
      event.preventDefault();
      console.log("Sign up form submitted");
      const formData = new FormData(event.currentTarget);
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        password: formData.get("password"),
        role: formData.get("role"),
      };

      // Send the signup data to the backend API
      const res = axios.post('http://localhost:5000/api/auth/signup', data)

      console.log("Response from backend:", res.message);
    } catch (error) {
      console.error("Error during signup:", error);
    }
  };

  const handleLoginSubmit = (event) => {
    try {
      event.preventDefault();
      console.log("in login")
    } catch (error) {
      console.error("Error during login:", error);
    }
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
          <LoginForm onSubmit={handleLoginSubmit} onSwitch={() => navigate("/signup")} />,
        )}
      />
      <Route
        path="/signup"
        element={renderAuthenticationPage(
          <SignupForm onSubmit={handleSignupSubmit} onSwitch={() => navigate("/login")} />,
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
