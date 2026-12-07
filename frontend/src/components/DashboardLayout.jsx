import Navigation from "./Navigation";

function DashboardLayout({ dashboard, onLogout, pending }) {
  return (
    <main className={`dashboard-page dashboard-${dashboard.accent}`}>
      <Navigation>
        <button className="text-button" type="button" onClick={onLogout} disabled={pending}>
          {pending ? "Logging out…" : "Log out"}
        </button>
      </Navigation>
      <section className="dashboard-content" aria-label="Dashboard overview">
        <dl className="metric-grid">
          {dashboard.metrics.map((label) => (
            <div className="metric-card" key={label}>
              <dt>{label}</dt>
              <dd aria-label="Unavailable">—</dd>
            </div>
          ))}
        </dl>
        <div className="workspace-grid">
          {dashboard.sections.map((section) => (
            <article className="workspace-card" key={section}>
              <h2>{section}</h2>
              <span className="workspace-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default DashboardLayout;
