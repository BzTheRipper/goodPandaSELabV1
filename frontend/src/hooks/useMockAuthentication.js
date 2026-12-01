import { useState } from "react";

// Encapsulates the temporary client-side authentication state.
function useMockAuthentication() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("customer");

  const logIn = (selectedRole = "customer") => {
    setRole(selectedRole);
    setIsLoggedIn(true);
  };
  const logOut = () => setIsLoggedIn(false);

  return { isLoggedIn, role, logIn, logOut };
}

export default useMockAuthentication;
