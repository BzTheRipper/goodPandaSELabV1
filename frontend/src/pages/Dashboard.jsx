import Navigation from "../components/Navigation";

// Each account role has its own placeholder cards while dashboard features are built.
const dashboardTypes = {
  admin: {
    label: "Admin workspace",
    title: "GoodPanda at a glance.",
    intro: "Platform activity, user management, and partner approvals will appear here.",
    icon: "shield",
    metrics: ["Active customers", "Partner restaurants", "Orders today"],
    sections: ["Platform activity", "User management", "Partner approvals"],
    accent: "admin",
  },
  restaurant_owner: {
    label: "Restaurant owner workspace",
    title: "Grow your restaurant.",
    intro: "Your menu, orders, and storefront will have a home here.",
    icon: "store",
    metrics: ["Today’s orders", "Menu items", "Store rating"],
    sections: ["Today’s orders", "Your menu", "Restaurant performance"],
    accent: "owner",
  },
  customer: {
    label: "Customer workspace",
    title: "What are you craving?",
    intro: "Your favorite restaurants and upcoming orders will appear here.",
    icon: "bag",
    metrics: ["Active order", "Saved places", "Past orders"],
    sections: ["Recommended for you", "Your recent orders", "Saved restaurants"],
    accent: "customer",
  },
};

const iconPaths = {
  shield: "M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z",
  store: "M4 10v9h16v-9M3 10l2-6h14l2 6M8 19v-5h8v5M3 10c1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0 1.2 1.2 2.5 1.2 3.7 0",
  bag: "M5 8h14l-1 12H6L5 8Zm3 0a4 4 0 0 1 8 0",
};

function DashboardIcon({ type }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={iconPaths[type]}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function Dashboard({ role, onLogout, pending }) {
  const dashboard = dashboardTypes[role] || dashboardTypes.customer;

  return (
    <main className={`dashboard-page dashboard-${dashboard.accent}`}>
      <Navigation>
        <button className="text-button" type="button" onClick={onLogout} disabled={pending}>
          {pending ? "Logging out…" : "Log out"}
        </button>
      </Navigation>
      <section className="dashboard-content" aria-labelledby="dashboard-title">
        <div className="dashboard-heading">
          <div className="dashboard-icon"><DashboardIcon type={dashboard.icon} /></div>
          <div>
            <p className="eyebrow">{dashboard.label}</p>
            <h1 id="dashboard-title">{dashboard.title}</h1>
            <p className="intro">{dashboard.intro}</p>
          </div>
        </div>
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

export default Dashboard;
