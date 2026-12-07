import AdminPanel from "./admin/AdminPanel";
import RestaurantOwnerPanel from "./restaurant-owner/RestaurantOwnerPanel";
import CustomerPanel from "./customer/CustomerPanel";

export default function Panel({ role, onLogout, pending }) {
  switch (role) {
    case "admin":
      return <AdminPanel onLogout={onLogout} pending={pending} />;
    case "restaurant_owner":
      return <RestaurantOwnerPanel onLogout={onLogout} pending={pending} />;
    default:
      return <CustomerPanel onLogout={onLogout} pending={pending} />;
  }
}
