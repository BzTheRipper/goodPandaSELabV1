import { Heart, Package, ReceiptText, Utensils } from "lucide-react";
import PanelLayout from "../../components/PanelLayout";

const panel = {
  accent: "customer",
  title: "Customer panel",
  description: "Find your next meal, keep track of orders, and revisit your favorite places.",
  icon: Utensils,
  metrics: [
    { label: "Active orders", icon: Package },
    { label: "Saved places", icon: Heart },
    { label: "Past orders", icon: ReceiptText },
  ],
  sections: [
    { id: "discover", label: "Discover", title: "Recommended for you", description: "Explore nearby restaurants and find something good to eat.", icon: Utensils },
    { id: "orders", label: "Orders", title: "Your recent orders", description: "Track an active delivery or see what you ordered last time.", icon: ReceiptText },
    { id: "saved", label: "Saved", title: "Saved restaurants", description: "Keep your favorite restaurants together for an easy return visit.", icon: Heart },
  ],
};

export default function CustomerPanel({ onLogout, pending }) {
  return <PanelLayout panel={panel} onLogout={onLogout} pending={pending} />;
}
