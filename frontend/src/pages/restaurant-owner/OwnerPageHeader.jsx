// OwnerPageHeader.jsx
// The top part every owner page shares: a "Back to panel" link, the title,
// and (on pages not connected to the backend yet) a note that it shows sample data.
import { Link } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import "./OwnerPages.css";

// isSample = false hides the yellow "sample data" note (for pages that use real data, like Menu).
export default function OwnerPageHeader({ eyebrow, title, description, children, isSample = true }) {
  return (
    <>
      <Link to="/restaurant_owner_panel" className="op-back">
        <ArrowLeft size={16} /> Back to panel
      </Link>

      <header className="op-header">
        <div>
          <span className="op-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {/* Buttons on the right side, like "Add dish" */}
        {children && <div className="op-header-actions">{children}</div>}
      </header>

      {isSample && (
        <p className="op-sample-note">
          <Info size={16} /> Sample data. This page isn't connected to the backend yet, so nothing here is saved.
        </p>
      )}
    </>
  );
}
