// AdminPanel.jsx
import { Activity, ClipboardList, LayoutDashboard, Plane, ShieldCheck, Store, Users } from "lucide-react";
import PanelLayout from "../../components/PanelLayout";
import { useAuthState } from "../../store/useAuthStore";



const panel = {
  accent: "admin",
  title: "Admin panel",
  description: "Monitor platform activity, manage accounts, and review restaurant applications.",
  icon: ShieldCheck,
  metrics: [
    { label: "Active customers", icon: Users },
    { label: "Partner restaurants", icon: Store },
    { label: "Orders today", icon: ClipboardList },
    { label: "Drones", icon: Plane, path: "/admin_panel/drones" },
    { label: "Dashboard", icon: LayoutDashboard, path: "/admin_panel/dashboard" },
  ],
  sections: [
    { id: "activity", path: "/admin_panel/activity", label: "Activity", title: "Platform activity", description: "Review order volume and recent platform updates.", icon: Activity },
    { id: "users", path: "/admin_panel/users", label: "Users", title: "User management", description: "Find customer and restaurant owner accounts.", icon: Users },
    { id: "approvals", path: "/admin_panel/approvals", label: "Approvals", title: "Partner approvals", description: "Review applications from restaurants that want to join GoodPanda.", icon: Store },
    { id: "drones", path: "/admin_panel/drones", label: "Drones", title: "Drone fleet", description: "Add, edit and check the drones that deliver orders.", icon: Plane },
  ],
};

export default function AdminPanel() {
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
