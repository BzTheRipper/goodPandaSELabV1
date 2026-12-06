// Reusable GoodPanda brand mark and home link.
import { Link } from "react-router-dom";

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="GoodPanda home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path
            d="M12 3.5c1.5 2.7 2.7 4 5.4 5.4-2.7 1.5-4 2.7-5.4 5.4-1.5-2.7-2.7-4-5.4-5.4 2.7-1.5 4-2.7 5.4-5.4Z"
            fill="currentColor"
          />
          <circle cx="12" cy="12" r="2.2" fill="#f5f7f2" />
        </svg>
      </span>
      GoodPanda
    </Link>
  );
}

export default Brand;
