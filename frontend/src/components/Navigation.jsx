import Brand from "./Brand";

// Shared navigation layout for authenticated and unauthenticated pages.
function Navigation({ children }) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <Brand />
      {children}
    </nav>
  );
}

export default Navigation;
