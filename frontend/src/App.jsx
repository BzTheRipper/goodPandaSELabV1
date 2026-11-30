import { useState } from "react";
import Dashboard from "./components/Dashboard";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import useMockAuthentication from "./hooks/useMockAuthentication";

// Coordinates authentication mode selection and page-level rendering.
function App() {
  const [mode, setMode] = useState("login");
  const { isLoggedIn, logIn, logOut } = useMockAuthentication();
  const handleSubmit = (event) => {
    event.preventDefault();
    logIn();
  };
  const showLogin = () => setMode("login");
  const showSignup = () => setMode("signup");

  if (isLoggedIn) return <Dashboard onLogout={logOut} />;

  const authenticationForm =
    mode === "login" ? (
      <LoginForm onSubmit={handleSubmit} onSwitch={showSignup} />
    ) : (
      <SignupForm onSubmit={handleSubmit} onSwitch={showLogin} />
    );

  return (
    <main className="auth-page">
      <Navigation>
        <span className="status">
          <span aria-hidden="true">●</span> React frontend
        </span>
      </Navigation>
      {authenticationForm}
    </main>
  );
}

export default App;
