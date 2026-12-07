import DashboardLayout from "../../components/DashboardLayout";

const dashboard = {
  metrics: ["Active customers", "Partner restaurants", "Orders today"],
  sections: ["Platform activity", "User management", "Partner approvals"],
  accent: "admin",
};

export default function AdminDashboard({ onLogout, pending }) {
  return <DashboardLayout dashboard={dashboard} onLogout={onLogout} pending={pending} />;
}
