import AdminDashboard from "./admin/AdminDashboard";
import RestaurantOwnerDashboard from "./restaurant-owner/RestaurantOwnerDashboard";
import CustomerDashboard from "./customer/CustomerDashboard";

export default function Dashboard({ role, onLogout, pending }) {
  switch (role) {
    case "admin":
      return <AdminDashboard onLogout={onLogout} pending={pending} />;
    case "restaurant_owner":
      return <RestaurantOwnerDashboard onLogout={onLogout} pending={pending} />;
    default:
      return <CustomerDashboard onLogout={onLogout} pending={pending} />;
  }
}
