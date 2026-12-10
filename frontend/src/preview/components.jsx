import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

// Shows a Figma icon at the exact size the design uses.
export function Icon({ src, w, h, className = "" }) {
  return <img className={`gp-icon ${className}`} src={src} alt="" width={w} height={h ?? w} style={{ width: w, height: h ?? w }} />;
}

// Header used on the restaurant list and restaurant pages (Figma 163:2 and 166:3766).
export function ShopHeader({ showSearch = false }) {
  const { count } = useCart();

  return (
    <header className="gp-shop-header">
      <div className="gp-shop-header-inner">
        <div className="gp-row gp-gap-32">
          <Link to="/preview" className="gp-row gp-gap-4">
            <img className="gp-shop-logo" src="/figma/list/logo.png" alt="" />
            <span className="gp-shop-brand">GoodPanda</span>
          </Link>
          <span className="gp-address-pill">
            <Icon src="/figma/list/pin.svg" w={12} h={15} />
            <span>742 Evergreen Terrace</span>
            <Icon src="/figma/list/chevron-down.svg" w={8} h={4.933} />
          </span>
        </div>

        <nav className="gp-shop-nav">
          <Link to="/preview/restaurants" className="gp-shop-nav-active">Restaurants</Link>
          <span>Offers</span>
          <span>Partner Support</span>
        </nav>

        <div className="gp-row gp-gap-16">
          {showSearch && (
            <span className="gp-shop-icon-button">
              <Icon src="/figma/restaurant/search.svg" w={15} />
            </span>
          )}
          <Link to="/preview/cart" className="gp-shop-icon-button" aria-label="Cart">
            <Icon src="/figma/list/bag.svg" w={13.333} h={16.667} />
            {count > 0 && <span className="gp-shop-cart-count">{count}</span>}
          </Link>
          <span className="gp-shop-divider" />
          <span className="gp-row gp-gap-4 gp-shop-user">
            <img className="gp-shop-avatar" src="/figma/list/profile.png" alt="" />
            <span>Alex</span>
          </span>
        </div>
      </div>
    </header>
  );
}

// Footer used on the restaurant list and restaurant pages.
export function ShopFooter() {
  return (
    <footer className="gp-shop-footer">
      <div className="gp-shop-footer-inner">
        <div className="gp-row gp-gap-8">
          <span className="gp-shop-brand">GoodPanda</span>
          <span className="gp-shop-copyright">© 2025 GoodPanda Technologies Inc. All rights reserved.</span>
        </div>
        <div className="gp-row gp-gap-24 gp-shop-footer-links">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Security</span>
          <span>Support</span>
        </div>
      </div>
    </footer>
  );
}
