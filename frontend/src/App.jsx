// App.jsx
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import useMockAuthentication from "./hooks/useMockAuthentication";
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

// Coordinates route-based authentication pages and the temporary client-side session.
function App() {
  const { isLoggedIn, role, logIn, logOut } = useMockAuthentication();
  const navigate = useNavigate();
  const location = useLocation();

  // Completes the temporary client-side authentication flow and redirects to the dashboard.
  const handleSignupSubmit = async (event) => {
    try {
      event.preventDefault();
      console.log("Sign up form submitted");
      const signupFormData = new FormData(event.currentTarget);
      const data = {
        name: signupFormData.get("name"),
        email: signupFormData.get("email"),
        phone: signupFormData.get("phone"),
        password: signupFormData.get("password"),
        role: signupFormData.get("role"),
      };

      // Send the signup data to the backend API
      const res = await axios.post('http://localhost:5000/api/auth/signup', data)

      navigate("/login");
      toast.success("Please log in");
      if (res.status === 201) {
        toast.success(res.data.message);
      }

    } catch (error) {
      console.error("Error during signup:", error);
      toast.error("Error during signup");
    }
  };

  const handleLoginSubmit =  async(event) => {
    try {
      event.preventDefault();
      const loginFormData = new FormData(event.currentTarget);
      const data = {
        identity: loginFormData.get("identifier"),
        password: loginFormData.get("password"),
        role: loginFormData.get("role"),
      };
      const res = await axios.post('http://localhost:5000/api/auth/login', data);
      if (res.status === 200) {
        toast.success(res.data.message);
        navigate("/dashboard");
      }

    } catch (error) {
      console.error("Error during login:", error);
      toast.error("Error during login");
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
    <>
    <Toaster position="top-center" />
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
    </>
  );
}


export default App;
