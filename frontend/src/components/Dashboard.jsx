import Navigation from "./Navigation";

// Temporary dashboard displayed after the mock authentication flow succeeds.
function Dashboard({ onLogout }) {
  return (
    <main className="dashboard-page">
      <Navigation>
        <button className="text-button" type="button" onClick={onLogout}>Log out</button>
      </Navigation>
      <section className="dashboard-content" aria-labelledby="dashboard-title">
        <p className="eyebrow">Dashboard</p>
        <h1 id="dashboard-title">You’re all set.</h1>
        <p className="intro">This is a temporary dashboard while the backend is being prepared.</p>
        <div className="dashboard-card">
          <span className="card-icon" aria-hidden="true">✓</span>
          <div><h2>Welcome to GoodPanda</h2><p>Your account area will appear here.</p></div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
