import DashboardLayout from "../../components/DashboardLayout";

const dashboard = {
  metrics: ["Today’s orders", "Menu items", "Store rating"],
  sections: ["Today’s orders", "Your menu", "Restaurant performance"],
  accent: "owner",
};

export default function RestaurantOwnerDashboard({ onLogout, pending }) {
  return <DashboardLayout dashboard={dashboard} onLogout={onLogout} pending={pending} />;
}
