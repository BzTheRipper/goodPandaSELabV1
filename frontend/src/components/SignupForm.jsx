// Signup form for the temporary client-side authentication flow.


export default function SignupForm( {onSubmit, onSwitch} ) {

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <p className="eyebrow">Welcome to GoodPanda</p>
      <h1 id="auth-title">Create your account</h1>
      <p className="form-intro">Sign up to get started.</p>
      <form onSubmit={onSubmit}>
        <label>Full name<input name="fullname" type="text" placeholder="Your full name" required /></label>
        <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
        <label>
          Phone number
          <span className="phone-field">
            <span className="phone-prefix">+880</span>
            <input name="phone" type="tel" inputmode="tel" placeholder="01712345678" pattern="^(\+880|0)?1[0-9]{9}$" maxlength="14" title="Enter a valid Bangladeshi mobile number" required/>
          </span>
        </label>
        <label>Password<input name="password" type="password" placeholder="••••••••" minLength="6" required /></label>
        {/* Signup exposes only the roles allowed by the backend's public signup contract. */}
        <label>Account type
          <select name="role" defaultValue="customer">
            <option value="customer">Customer</option>
            <option value="restaurant_owner">Restaurant owner</option>
          </select>
        </label>
        <button className="button button-primary submit-button" type="submit">Sign up</button>
      </form>
      <p className="form-switch">
        Already have an account?{' '}
        <button type="button" onClick={onSwitch}>Login</button>
      </p>
    </section>
  );
}
