import { useState } from "react";

// Encapsulates the temporary client-side authentication state.
function useMockAuthentication() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const logIn = () => setIsLoggedIn(true);
  const logOut = () => setIsLoggedIn(false);

  return { isLoggedIn, logIn, logOut };
}

export default useMockAuthentication;
