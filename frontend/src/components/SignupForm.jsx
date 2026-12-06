import { Link } from "react-router-dom";

function SignupForm({ onSubmit, pending }) {
  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">Create your account</h1>
      <form onSubmit={onSubmit}>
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
          <input name="password" type="password" autoComplete="new-password" minLength={6} required />
        </label>
        <label>
          Account type
          <select name="role" defaultValue="customer">
            <option value="customer">Customer</option>
            <option value="restaurant_owner">Restaurant owner</option>
          </select>
        </label>
        <button className="button button-primary submit-button" type="submit" disabled={pending}>
          {pending ? "Creating account…" : "Sign up"}
        </button>
      </form>
      <p className="form-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}

export default SignupForm;
