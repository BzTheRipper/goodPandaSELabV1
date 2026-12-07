import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthState } from "../store/useAuthStore";

function LoginForm() {

  const { login, isLoggingIn } = useAuthState();
  const [showPassword, setShowPassword] = useState(false);

  // Keep the password out of React state.
  const handleSubmit = (e) => {
    e.preventDefault();
    login(Object.fromEntries(new FormData(e.currentTarget)));
  }

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">Log in to your account</h1>
      <form onSubmit={handleSubmit}>
        <label>

          Email or phone
          <input name="identity" type="text" autoComplete="username" required />

        </label>
        <label>

          Password
          <input name="password" autoComplete="current-password" minLength={6} required type={showPassword ? "text" : "password"} />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowPassword(!showPassword)}
          >
            {
              showPassword ?
                <EyeOff className="size-5 text-base-content/40" />
                :
                <Eye className="size-5 text-base-content/40" />
            }
          </button>

        </label>
        <button className="button button-primary submit-button" type="submit" disabled={isLoggingIn}>
          {
            isLoggingIn ?
              (
                <>
                  <Loader2 className='size-5 animate-spin' />
                  Loggin In...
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
  );
}

export default LoginForm;
