import { BarChart3, BookOpen, ClipboardList, Star, Store } from "lucide-react";
import PanelLayout from "../../components/PanelLayout";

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
    { id: "orders", label: "Orders", title: "Today’s orders", description: "See incoming orders and follow what’s in the kitchen.", icon: ClipboardList },
    { id: "menu", label: "Menu", title: "Your menu", description: "Review dishes, prices, and availability.", icon: BookOpen },
    { id: "performance", label: "Performance", title: "Restaurant performance", description: "See order trends and customer ratings over time.", icon: BarChart3 },
  ],
};

export default function RestaurantOwnerPanel({ onLogout, pending }) {
  return <PanelLayout panel={panel} onLogout={onLogout} pending={pending} />;
}
