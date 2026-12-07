import { Activity, ClipboardList, ShieldCheck, Store, Users } from "lucide-react";
import PanelLayout from "../../components/PanelLayout";

const panel = {
  accent: "admin",
  title: "Admin panel",
  description: "Monitor platform activity, manage accounts, and review restaurant applications.",
  icon: ShieldCheck,
  metrics: [
    { label: "Active customers", icon: Users },
    { label: "Partner restaurants", icon: Store },
    { label: "Orders today", icon: ClipboardList },
  ],
  sections: [
    { id: "activity", label: "Activity", title: "Platform activity", description: "Review order volume and recent platform updates.", icon: Activity },
    { id: "users", label: "Users", title: "User management", description: "Find customer and restaurant owner accounts.", icon: Users },
    { id: "approvals", label: "Approvals", title: "Partner approvals", description: "Review applications from restaurants that want to join GoodPanda.", icon: Store },
  ],
};

export default function AdminPanel({ onLogout, pending }) {
  return <PanelLayout panel={panel} onLogout={onLogout} pending={pending} />;
}
