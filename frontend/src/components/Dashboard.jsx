import Navigation from "./Navigation";

// Temporary dashboard displayed after the mock authentication flow succeeds.
// Defines the empty workspace copy and visual cue for each supported mock role.
const dashboardTypes = {
  admin: { label: "Admin workspace", title: "Keep GoodPanda moving.", intro: "Your platform controls will live here.", icon: "⌘", empty: "Admin tools are ready to be added." },
  restaurant_owner: { label: "Restaurant owner workspace", title: "Grow your restaurant.", intro: "Manage your menu, orders, and storefront from one place.", icon: "✦", empty: "Your restaurant workspace is ready for setup." },
  customer: { label: "Customer workspace", title: "What are you craving?", intro: "Your favorite restaurants and upcoming orders will appear here.", icon: "⌂", empty: "Restaurant discovery and orders are coming soon." },
};

function Dashboard({ role, onLogout }) {
  const dashboard = dashboardTypes[role] || dashboardTypes.customer;
  return (
    <main className="dashboard-page">
      <Navigation>
        <span className="role-pill"><span className="role-dot" aria-hidden="true" />{dashboard.label}</span>
        <button className="text-button" type="button" onClick={onLogout}>Log out</button>
      </Navigation>
      <section className="dashboard-content" aria-labelledby="dashboard-title">
        <p className="eyebrow">{dashboard.label}</p>
        <h1 id="dashboard-title">{dashboard.title}</h1>
        <p className="intro">{dashboard.intro}</p>
        <div className="dashboard-card">
          <span className="card-icon" aria-hidden="true">{dashboard.icon}</span>
          <div><h2>Your dashboard is empty for now</h2><p>{dashboard.empty}</p></div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
