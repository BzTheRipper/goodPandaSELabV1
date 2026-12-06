import { Link } from "react-router-dom";

function LoginForm({ onSubmit, pending }) {
  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">Log in to your account</h1>
      <form onSubmit={onSubmit}>
        <label>
          Email or phone
          <input name="identity" type="text" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" minLength={6} required />
        </label>
        <button className="button button-primary submit-button" type="submit" disabled={pending}>
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="form-switch">
        Don&apos;t have an account? <Link to="/signup">Sign up</Link>
      </p>
    </section>
  );
}

export default LoginForm;
