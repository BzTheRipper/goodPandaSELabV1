import { Link } from "react-router-dom";
import { useState } from "react";
import { Eye, EyeOff, Loader2  } from "lucide-react";
import { useAuthState } from "../store/useAuthStore";
import Navigation from "./Navigation";

function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const {signup, isSigningUp} = useAuthState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(Object.fromEntries(new FormData(e.currentTarget)));
  }

  return (
    // The page around the card: background plus the top bar with the GoodPanda logo (links home).
    <main className="auth-page">
      <Navigation />
    <section className="auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">Create your account</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Full name
          <input name="fullname" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Phone number
          <span className="phone-field">
            <span className="phone-prefix" aria-hidden="true">+880</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel-national"
              placeholder="1712345678"
              pattern="(?:\+?880|0)?1[0-9]{9}"
              maxLength={14}
              title="Enter a valid Bangladeshi mobile number"
              required
            />
          </span>
        </label>
        <label>
          Password
          <div className="password-field">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={6}
              required
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </label>
        <label>
          Account type
          <select name="role" defaultValue="customer">
            <option value="customer">Customer</option>
            <option value="restaurant_owner">Restaurant owner</option>
          </select>
        </label>
        <button className="button button-primary submit-button" type="submit" disabled={isSigningUp}>
          {
            isSigningUp ?
              (
                <>
                  <Loader2 className="spin" />
                  Signing Up...
                </>
              )
              :
              (
                "Sign up"
              )
          }
        </button>
      </form>
      <p className="form-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
    </main>
  );
}

export default SignupForm;
