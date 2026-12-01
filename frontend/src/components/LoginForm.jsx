// Login form for the temporary client-side authentication flow.
function LoginForm({ onSubmit, onSwitch }) {
  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <p className="eyebrow">Welcome to GoodPanda</p>
      <h1 id="auth-title">Log in to your account</h1>
      <p className="form-intro">Enter your details to continue.</p>
      <form onSubmit={onSubmit}>
        <label>Email or phone<input name="identifier" type="text" autoComplete="username" placeholder="you@example.com or 01712345678" required /></label>
        <label>Password<input name="password" type="password" placeholder="••••••••" minLength="6" required /></label>
        {/* Lets the mock flow preview each role-specific dashboard. */}
        <label>Continue as
          <select name="role" defaultValue="customer">
            <option value="customer">Customer</option>
            <option value="restaurant_owner">Restaurant owner</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <button className="button button-primary submit-button" type="submit">Log in</button>
      </form>
      <p className="form-switch">
        Don&apos;t have an account?{' '}
        <button type="button" onClick={onSwitch}>Sign up</button>
      </p>
    </section>
  )
}

export default LoginForm
