import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import Landing from "./pages/Landing";
import { Loader2 } from "lucide-react";
import { useAuthState } from "./store/useAuthStore"
import CustomerPanel from "./pages/customer/CustomerPanel"
import RestaurantOwnerPanel from "./pages/restaurant-owner/RestaurantOwnerPanel"
import AdminPanel from "./pages/admin/AdminPanel"
import CustomerPreview from "./preview/CustomerPreview"
import Users from "./pages/admin/Users";
import Approvals from "./pages/admin/Approvals";
import Activity from "./pages/admin/Activity";
import Orders from "./pages/restaurant-owner/Orders";
import Menu from "./pages/restaurant-owner/Menu";
import Performance from "./pages/restaurant-owner/Performance";
import Admins from "./pages/restaurant-owner/Admins";
import NotFound from "./pages/NotFound";
import AdminDronePage from "./pages/admin/AdminDronePage";
import AdminDashboard from "./pages/admin/AdminDashboard";


function App() {
  const { checkAuth, authUser, isCheckAuthUser } = useAuthState();


  useEffect(() => {
    checkAuth();
  }, [checkAuth])

  if (isCheckAuthUser && !authUser) {
    return (
      <div className="page-loader">
        <Loader2 className="spin" />
        <span>Verifying session...</span>
      </div>
    )
  }

  const allowOnly = (role, page) => {
    if (!authUser) return <Navigate to="/login" replace />;   // login করেনি
    if (authUser.usertype !== role) return <NotFound />;      // role মেলে না
    return page;
  };

  const handleLandingPageWhileAuth = async () => {
    if (authUser) {
      if (authUser.usertype == "customer") {
        return <Navigate to="/customer_panel" />
      }
      else if (authUser.usertype == "restaurant_owner") {
        return <Navigate to="/restaurant_owner_panel" />
      }
      else if (authUser.usertype == "admin") {
        return <Navigate to="/admin_panel" />
      }
      else {
        return <Landing />
      }
    }
    else {
      return <Landing />;
    }

  }

  const handleSignupPageWhileAuth = async () => {
    if (authUser) {
      if (authUser.usertype == "customer") {
        return <Navigate to="/customer_panel" />
      }
      else if (authUser.usertype == "restaurant_owner") {
        return <Navigate to="/restaurant_owner_panel" />
      }
      else if (authUser.usertype == "admin") {
        return <Navigate to="/admin_panel" />
      }
      else {
        return <SignupForm />;
      }
    }
    else {
      return <SignupForm />;
    }
  }

  const handleLoginPageWhileAuth = async () => {
    if (authUser) {
      if (authUser.usertype == "customer") {
        return <Navigate to="/customer_panel" />
      }
      else if (authUser.usertype == "restaurant_owner") {
        return <Navigate to="/restaurant_owner_panel" />
      }
      else if (authUser.usertype == "admin") {
        return <Navigate to="/admin_panel" />
      }
      else {
        return <LoginForm />;
      }
    }
    else {
      return <LoginForm />;
    }
  }

  // Each role's own panel page.
  const panelPathFor = {
    customer: "/customer_panel",
    restaurant_owner: "/restaurant_owner_panel",
    admin: "/admin_panel",
  };

  // Used for the home, login and signup pages: logged-in users go to their own panel instead.
  const sendToPanelOr = (page) => {
    const panelPath = authUser && panelPathFor[authUser.usertype];
    return panelPath ? <Navigate to={panelPath} /> : page;
  };

  return (
    <>
      <Toaster toastOptions={{
        duration: 4000,
      }}
        position="top-center"
        reverseOrder={false} />

      <Routes>
        <Route path="/" element={sendToPanelOr(<Landing />)} />
        <Route path="/login" element={sendToPanelOr(<LoginForm />)} />
        <Route path="/signup" element={sendToPanelOr(<SignupForm />)} />
        <Route path="/preview/*" element={<CustomerPreview />} />

        {/* Customer */}
        <Route path="/customer_panel" element={allowOnly("customer", <CustomerPanel />)} />

        {/* Admin */}
        <Route path="/admin_panel" element={allowOnly("admin", <AdminPanel />)} />
        <Route path="/admin_panel/users" element={allowOnly("admin", <Users />)} />
        <Route path="/admin_panel/approvals" element={allowOnly("admin", <Approvals />)} />
        <Route path="/admin_panel/activity" element={allowOnly("admin", <Activity />)} />
        <Route path="/admin_panel/drones" element={allowOnly("admin", <AdminDronePage />)} />
        <Route path="/admin_panel/dashboard" element={allowOnly("admin", <AdminDashboard />)} />

        {/* Restaurant owner */}
        <Route path="/restaurant_owner_panel" element={allowOnly("restaurant_owner", <RestaurantOwnerPanel />)} />
        <Route path="/restaurant_owner_panel/orders" element={allowOnly("restaurant_owner", <Orders />)} />
        <Route path="/restaurant_owner_panel/menu" element={allowOnly("restaurant_owner", <Menu />)} />
        <Route path="/restaurant_owner_panel/performance" element={allowOnly("restaurant_owner", <Performance />)} />
        <Route path="/restaurant_owner_panel/admins" element={allowOnly("restaurant_owner", <Admins />)} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
