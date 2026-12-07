import DashboardLayout from "../../components/DashboardLayout";

const dashboard = {
  metrics: ["Active order", "Saved places", "Past orders"],
  sections: ["Recommended for you", "Your recent orders", "Saved restaurants"],
  accent: "customer",
};

export default function CustomerDashboard({ onLogout, pending }) {
  return <DashboardLayout dashboard={dashboard} onLogout={onLogout} pending={pending} />;
}
