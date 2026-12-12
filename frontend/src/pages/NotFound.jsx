import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h1 style={{ fontSize: 72, margin: 0 }}>404</h1>
        <p style={{ fontSize: 18, opacity: 0.7 }}>The page you are looking for does not exist.</p>
        <Link to="/" className="button button-primary" style={{ marginTop: 16, display: "inline-block" }}>
          Go home
        </Link>
      </div>
    </div>
  );
}