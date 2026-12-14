import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthState } from "../store/useAuthStore";
import Navigation from "./Navigation";

function LoginForm() {

  const { login, isLoggingIn } = useAuthState();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(Object.fromEntries(new FormData(e.currentTarget)));
  }

  return (
    // The page around the card: background plus the top bar with the GoodPanda logo (links home).
    <main className="auth-page">
      <Navigation />
    <section className="auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">Log in to your account</h1>
      <form onSubmit={handleSubmit}>
        <label>

          Email or phone
          <input name="identity" type="text" autoComplete="username" required />

        </label>
        <label>

          Password
          <div className="password-field">
            <input
              name="password"
              autoComplete="current-password"
              minLength={6}
              required
              type={showPassword ? "text" : "password"}
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

        </label>
        <button className="button button-primary submit-button" type="submit" disabled={isLoggingIn}>
          {
            isLoggingIn ?
              (
                <>
                  <Loader2 className="spin" />
                  Logging in...
                </>
              )
              :
              (
                "Log in"
              )
          }
        </button>
      </form>
      <p className="form-switch">
        Don&apos;t have an account? <Link to="/signup">Sign up</Link>
      </p>
    </section>
    </main>
  );
}

export default LoginForm;
