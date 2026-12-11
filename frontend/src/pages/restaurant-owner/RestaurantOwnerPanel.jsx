// RestaurantOwnerPanel.jsx
import { BarChart3, BookOpen, ClipboardList, MessageCircle, Star, Store } from "lucide-react";
import PanelLayout from "../../components/PanelLayout";
import { useAuthState } from "../../store/useAuthStore";
import { Loader2 } from "lucide-react";

const panel = {
  accent: "owner",
  title: "Restaurant owner panel",
  description: "Keep up with your kitchen’s orders, manage your menu, and see how your restaurant is doing.",
  icon: Store,
  metrics: [
    { label: "Today’s orders", icon: ClipboardList },
    { label: "Menu items", icon: BookOpen },
    { label: "Store rating", icon: Star },
  ],
  sections: [
    { id: "orders", path: "/restaurant_owner_panel/orders", label: "Orders", title: "Today’s orders", description: "See incoming orders and follow what’s in the kitchen.", icon: ClipboardList },
    { id: "menu", path: "/restaurant_owner_panel/menu", label: "Menu", title: "Your menu", description: "Review dishes, prices, and availability.", icon: BookOpen },
    { id: "performance", path: "/restaurant_owner_panel/performance", label: "Performance", title: "Restaurant performance", description: "See order trends and customer ratings over time.", icon: BarChart3 },
    { id: "admins", path: "/restaurant_owner_panel/admins", label: "Contact admins", title: "Contact admins", description: "Chat with the GoodPanda admin team.", icon: MessageCircle },
  ],
};

export default function RestaurantOwnerPanel() {
  const { logout, isLoggingOut } = useAuthState();

  if (isLoggingOut) {
    return (
      <div className="page-loader">
        <Loader2 className="spin" />
        <span>Logging out...</span>
      </div>
    );
  }

  return <PanelLayout panel={panel} onLogout={logout} pending={isLoggingOut} />;
}