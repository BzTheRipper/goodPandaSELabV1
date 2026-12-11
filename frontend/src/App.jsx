import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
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


function App() {
  const [session, setSession] = useState(undefined);
  const { checkAuth, authUser, isCheckAuthUser } = useAuthState();


  useEffect(() => {
    checkAuth();
  }, [checkAuth])

  if (isCheckAuthUser && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#050a05]">
        <Loader2 className='size-10 text-emerald-500 animate-spin' />
        <span className="ml-2 text-emerald-500 font-semibold">Verifying session...</span>
      </div>
    )
  }

  const handleLandingPageWhileAuth = () => {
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

  const handleSignupPageWhileAuth = () => {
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

  const handleLoginPageWhileAuth = () => {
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



  return (
    <>
      <Toaster toastOptions={{
        duration: 4000,
      }}
        position="top-center"
        reverseOrder={false} />

      <Routes>
        <Route path="/" element={handleLandingPageWhileAuth()} />
        <Route path="/login" element={handleLoginPageWhileAuth()} />
        <Route path="/signup" element={handleSignupPageWhileAuth()} />
        <Route path="/customer_panel" element={authUser ? <CustomerPanel /> : handleLandingPageWhileAuth()} />
        <Route path="/restaurant_owner_panel" element={authUser ? <RestaurantOwnerPanel /> : handleLandingPageWhileAuth()} />
        <Route path="/admin_panel" element={authUser ? <AdminPanel /> : handleLandingPageWhileAuth()} />
        {/* Figma design preview of the customer flow; static pages, no login needed. */}
        <Route path="/preview/*" element={<CustomerPreview />} />
        <Route path="/admin_panel/users" element={<Users />} />
        <Route path="/admin_panel/approvals" element={<Approvals />} />
        <Route path="/admin_panel/activity" element={<Activity />} />
        <Route path="/restaurant_owner_panel/orders" element={<Orders />} />
        <Route path="/restaurant_owner_panel/menu" element={<Menu />} />
        <Route path="/restaurant_owner_panel/performance" element={<Performance />} />
        <Route path="/restaurant_owner_panel/admins" element={<Admins />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
