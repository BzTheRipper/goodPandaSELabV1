import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import LoginForm from "./components/LoginForm";
import Navigation from "./components/Navigation";
import SignupForm from "./components/SignupForm";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import {Loader2} from "lucide-react";
import { checkSession, logIn, logOut, signUp } from "./services/authService";
import {useAuthState} from "./store/useAuthStore"

function App() {
  const navigate = useNavigate();
  const [session, setSession] = useState(undefined);
  const {checkAuth, authUser, isCheckAuthUser} = useAuthState(); 
  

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

  return (
    <>
      <Toaster toastOptions={{
          duration: 4000,
        }}
        position="top-center"
        reverseOrder={false} />
      <Routes>
        
      </Routes>
    </>
  );
}

export default App;
