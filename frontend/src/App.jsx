import { useState } from 'react'

function AuthForm({ mode, onSubmit, onSwitch }) {
  const isSignup = mode === 'signup'
  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <p className="eyebrow">Welcome to GoodPanda</p>
      <h1 id="auth-title">{isSignup ? 'Create your account' : 'Log in to your account'}</h1>
      <p className="form-intro">{isSignup ? 'Sign up to get started.' : 'Enter your details to continue.'}</p>
      <form onSubmit={onSubmit}>
        {isSignup && <label>Name<input name="name" type="text" placeholder="Your name" required /></label>}
        <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
        <label>Password<input name="password" type="password" placeholder="••••••••" minLength="6" required /></label>
        <button className="button button-primary submit-button" type="submit">{isSignup ? 'Sign up' : 'Log in'}</button>
      </form>
      <p className="form-switch">{isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}<button type="button" onClick={onSwitch}>{isSignup ? 'Log in' : 'Sign up'}</button></p>
    </section>
  )
}

function Dashboard({ onLogout }) {
  return (
    <main className="dashboard-page">
      <nav className="nav" aria-label="Dashboard navigation">
        <a className="brand" href="/" aria-label="GoodPanda home"><span className="brand-mark" aria-hidden="true">✦</span>GoodPanda</a>
        <button className="text-button" type="button" onClick={onLogout}>Log out</button>
      </nav>
      <section className="dashboard-content" aria-labelledby="dashboard-title">
        <p className="eyebrow">Dashboard</p>
        <h1 id="dashboard-title">You’re all set.</h1>
        <p className="intro">This is a temporary dashboard while the backend is being prepared.</p>
        <div className="dashboard-card"><span className="card-icon" aria-hidden="true">✓</span><div><h2>Welcome to GoodPanda</h2><p>Your account area will appear here.</p></div></div>
      </section>
    </main>
  )
}

function App() {
  const [mode, setMode] = useState('login')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  if (isLoggedIn) return <Dashboard onLogout={() => setIsLoggedIn(false)} />
  return (
    <main className="auth-page">
      <nav className="nav" aria-label="Main navigation"><a className="brand" href="/" aria-label="GoodPanda home"><span className="brand-mark" aria-hidden="true">✦</span>GoodPanda</a><span className="status"><span aria-hidden="true">●</span> React frontend</span></nav>
      <AuthForm mode={mode} onSubmit={(event) => { event.preventDefault(); setIsLoggedIn(true) }} onSwitch={() => setMode(mode === 'login' ? 'signup' : 'login')} />
    </main>
  )
}

export default App
