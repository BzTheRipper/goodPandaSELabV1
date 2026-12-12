import { LayoutGrid, LogOut } from "lucide-react";
import Navigation from "./Navigation";
import { Link } from "react-router-dom";

function PanelLayout({ panel, onLogout, pending, onSectionSelect }) {
  const { accent, title, description, icon: PanelIcon, metrics, sections } = panel;

  return (
    <div className={`panel-page panel-${accent}`}>
      <Navigation>
        <ul className="panel-nav-links">
          <li>
            <a href="#overview"><LayoutGrid aria-hidden="true" />Overview</a>
          </li>
          {sections.map(({ id, label, path }) => (
            <li key={id}><Link to={path}>{label}</Link></li>
          ))}
        </ul>
        <button className="button button-small panel-logout" type="button" onClick={onLogout} disabled={pending}>
          <LogOut aria-hidden="true" />
          {pending ? "Logging out…" : "Log out"}
        </button>
      </Navigation>
      <main className="panel-content">
        <header className="panel-intro" id="overview" tabIndex={-1}>
          <div>
            <span className="panel-preview">Panel preview</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <span className="panel-emblem" aria-hidden="true">
            <PanelIcon />
          </span>
        </header>

        <section className="panel-section" aria-labelledby="metrics-title">
          <h2 id="metrics-title">At a glance</h2>
          <dl className="metric-grid">
            {metrics.map(({ label, icon: Icon, path }) => {
              const card = (
                <div className="metric-card" key={label}>
                  <Icon className="panel-icon" aria-hidden="true" />
                  <dt>{label}</dt>
                  <dd aria-label="Data unavailable">—</dd>
                </div>
              );
              return path ? <Link to={path} key={label} style={{ color: "inherit", textDecoration: "none" }}>{card}</Link> : card;
            })}
          </dl>
        </section>

        <section className="panel-section" aria-labelledby="workspace-title">
          <h2 id="workspace-title">Coming soon</h2>
          {/* Make the section cards focusable when reached through a navbar link. */}
          <div className="workspace-grid">
            {sections.map(({ id, title, description, icon: Icon }) => (
              <article className="workspace-card" id={id} key={id} tabIndex={-1}>
                <Icon className="panel-icon" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default PanelLayout;
