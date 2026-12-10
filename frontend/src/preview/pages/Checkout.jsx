import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Icon } from "../components";
import { useCart } from "../CartContext";
import { deliverySpeeds, money } from "../data";

const img = "/figma/checkout";
const SERVICE_FEE = 1.85;
const TAX_RATE = 0.08;
const VOUCHER = 2.99;

// Checkout page (Figma 163:1222): delivery speed, basket, destination and order summary.
export default function Checkout() {
  const { items, count, subtotal, placeOrder } = useCart();
  const navigate = useNavigate();
  const [speedId, setSpeedId] = useState("standard");
  // Set when the order is placed, so the emptied cart does not send us back to the cart page.
  const orderPlaced = useRef(false);

  if (items.length === 0) {
    // Order just placed: stay quiet while we move on to the confirmation page.
    if (orderPlaced.current) return null;
    // Nothing to pay for: go back to the (empty) cart.
    return <Navigate to="/preview/cart" replace />;
  }

  const speed = deliverySpeeds.find((s) => s.id === speedId);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + speed.fee + SERVICE_FEE + tax - VOUCHER;

  // Saves the order for the confirmation page, empties the cart and moves on.
  function handlePlaceOrder() {
    orderPlaced.current = true;
    placeOrder({ items, subtotal, speed, service: SERVICE_FEE, tax, voucher: VOUCHER, total, reference: "#GP-84915" });
    navigate("/preview/order-confirmed");
  }

  return (
    <div className="gp-co">
      <header className="gp-co-header">
        <div className="gp-co-header-inner">
          <div className="gp-row gp-gap-16">
            <Link to="/preview" className="gp-row gp-gap-10">
              <span className="gp-co-logo"><Icon src={`${img}/logo-utensils.svg`} w={20} /></span>
              <span>
                <span className="gp-co-brand">GOOD PANDA</span>
                <span className="gp-co-brand-sub">QUICK COMMERCE</span>
              </span>
            </Link>
            <span className="gp-co-location">
              <Icon src={`${img}/pin.svg`} w={14} />
              124 Park Avenue, Apt 4B • Home
              <Icon src={`${img}/chevron-down.svg`} w={8.75} h={4.6} className="gp-co-location-chevron" />
            </span>
          </div>
          <div className="gp-co-search">
            <Icon src={`${img}/search.svg`} w={16} />
            <span>Search restaurants, groceries, daily essentials...</span>
          </div>
          <div className="gp-row gp-gap-20">
            <span className="gp-row gp-gap-6 gp-co-util"><Icon src={`${img}/help.svg`} w={16} />Help</span>
            <span className="gp-row gp-gap-6 gp-co-util"><Icon src={`${img}/orders.svg`} w={16} />Orders</span>
            <span className="gp-co-user"><Icon src={`${img}/user.svg`} w={16} /></span>
          </div>
        </div>
        <div className="gp-co-stepper">
          <span className="gp-co-step is-active">1. Cart</span>
          <span className="gp-co-step-line" />
          <span className="gp-co-step">2. Checkout &amp; Payment</span>
          <span className="gp-co-step-line" />
          <span className="gp-co-step is-later">3. Confirmation</span>
        </div>
      </header>

      <main className="gp-co-main">
        <div className="gp-row gp-between">
          <div className="gp-row gp-gap-12">
            <Link to="/preview/cart" className="gp-co-back" aria-label="Back to cart">
              <Icon src={`${img}/arrow-left.svg`} w={16} />
            </Link>
            <div>
              <span className="gp-co-eyebrow">RESTAURANT ORDER • GOOD PANDA KITCHEN</span>
              <h1 className="gp-co-title">
                My Cart ({count} item{count === 1 ? "" : "s"}) <span className="gp-co-title-dot">•</span> 124 Park Ave
              </h1>
            </div>
          </div>
          <span className="gp-co-fresh">
            <Icon src={`${img}/shield.svg`} w={14} />
            Freshness Guarantee • 15-min Ready
          </span>
        </div>

        <div className="gp-co-promo">
          <div className="gp-row gp-gap-12">
            <span className="gp-co-promo-icon"><Icon src={`${img}/bolt.svg`} w={16} /></span>
            <span>
              <strong className="gp-co-promo-title">You unlocked Free Express Delivery!</strong>
              <span className="gp-co-promo-text">Applied via panda promo <b>GOODPANDA</b> on orders over $25</span>
            </span>
          </div>
          <div className="gp-co-progress">
            <div className="gp-row gp-between">
              <span>{money(Math.max(subtotal, 25))} of $25.00</span>
              <strong>100% REACHED</strong>
            </div>
            <span className="gp-co-progress-bar"><span /></span>
          </div>
        </div>

        <div className="gp-co-layout">
          <div className="gp-co-left">
            <section className="gp-co-card">
              <div className="gp-row gp-between">
                <h2 className="gp-co-h2"><span className="gp-co-bolt">⚡</span>Choose Delivery Speed</h2>
                <span className="gp-co-guaranteed">
                  <Icon src={`${img}/clock.svg`} w={12} />
                  GUARANTEED TIME
                </span>
              </div>
              <p className="gp-co-hint">Select courier dispatch cadence for this order. Couriers track live on real-time radar.</p>
              <div className="gp-co-speeds">
                {deliverySpeeds.map((s) => {
                  const active = s.id === speedId;
                  return (
                    <button type="button" key={s.id} className={`gp-co-speed ${active ? "is-active" : ""}`} onClick={() => setSpeedId(s.id)}>
                      <span className="gp-row gp-between">
                        <span className="gp-row gp-gap-4 gp-co-speed-label">
                          {active ? <Icon src={`${img}/clock-green.svg`} w={12} /> : <span className="gp-co-speed-symbol">{s.id === "lightning" ? "⚡" : "≡"}</span>}
                          {s.label}
                        </span>
                        <span className="gp-co-radio"><span /></span>
                      </span>
                      <span className="gp-co-speed-time">{s.time}</span>
                      <span className="gp-co-speed-note">{s.note}</span>
                      <span className="gp-row gp-between gp-co-speed-foot">
                        <span>{s.fee === 0 ? "Delivery" : "Add-on"}</span>
                        <strong>{s.fee === 0 ? "FREE" : `+${money(s.fee)}`}</strong>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="gp-co-card">
              <div className="gp-row gp-between gp-co-basket-head">
                <h2 className="gp-co-h2-sm">🍴 Basket Items</h2>
                <span className="gp-co-muted">Order from Good Panda Kitchen #802</span>
              </div>
              {items.map((item) => (
                <div className="gp-row gp-gap-16 gp-co-item" key={item.id}>
                  <img className="gp-co-item-photo" src={item.image} alt={item.name} />
                  <div className="gp-co-item-info">
                    <h3>{item.name}{item.qty > 1 ? ` × ${item.qty}` : ""}</h3>
                    <p>{item.desc}</p>
                    {item.id.includes("pizza") && (
                      <div className="gp-row gp-gap-6">
                        <span className="gp-co-chip">+ Extra Cheese</span>
                        <span className="gp-co-chip">Crispy Thin</span>
                      </div>
                    )}
                  </div>
                  <strong className="gp-co-item-price">{money(item.price * item.qty)}</strong>
                </div>
              ))}
            </section>

            <section className="gp-co-card gp-row gp-gap-14">
              <span className="gp-co-dest-icon"><Icon src={`${img}/pin-blue.svg`} w={16} /></span>
              <div>
                <span className="gp-co-eyebrow-sm">DELIVERY DESTINATION</span>
                <div className="gp-row gp-gap-8">
                  <strong className="gp-co-dest">124 Park Avenue, Apt 4B</strong>
                  <span className="gp-co-hand">Hand to me</span>
                </div>
                <span className="gp-co-muted">Door code: #4402 • Buzz "Rodriguez" at entryway</span>
              </div>
            </section>
          </div>

          <aside className="gp-co-card gp-co-summary">
            <div className="gp-row gp-between">
              <h2 className="gp-co-h2">Order Summary</h2>
              <span className="gp-co-saved">Saved {money(VOUCHER)}</span>
            </div>
            <div className="gp-co-lines">
              <div className="gp-row gp-between"><span>Items Subtotal ({count} dish{count === 1 ? "" : "es"})</span><strong>{money(subtotal)}</strong></div>
              <div className="gp-row gp-between">
                <span className="gp-row gp-gap-4">Delivery Fee <Icon src={`${img}/info.svg`} w={12} /></span>
                {speed.fee === 0 ? <strong className="gp-co-green">FREE</strong> : <strong>{money(speed.fee)}</strong>}
              </div>
              <div className="gp-row gp-between">
                <span className="gp-row gp-gap-4">Service &amp; Packaging <Icon src={`${img}/info.svg`} w={12} /></span>
                <strong>{money(SERVICE_FEE)}</strong>
              </div>
              <div className="gp-row gp-between"><span>Estimated Taxes (8%)</span><strong>{money(tax)}</strong></div>
              <div className="gp-row gp-between gp-co-green">
                <span className="gp-row gp-gap-4"><Icon src={`${img}/check-circle.svg`} w={14} />Voucher (GOODPANDA)</span>
                <strong>-{money(VOUCHER)}</strong>
              </div>
            </div>
            <hr className="gp-co-divider" />
            <div className="gp-row gp-between gp-co-total">
              <span>
                <strong>Total Amount</strong>
                <span>Includes all local taxes</span>
              </span>
              <span className="gp-co-total-right">
                <strong>{money(total)}</strong>
                <span>Ready in ~{speed.time}</span>
              </span>
            </div>
            <button type="button" className="gp-co-pay" onClick={handlePlaceOrder}>
              <span className="gp-row gp-gap-6"><Icon src={`${img}/lock.svg`} w={14} />Proceed to Checkout</span>
              <span className="gp-row gp-gap-4">{money(total)}<Icon src={`${img}/arrow-right.svg`} w={14} /></span>
            </button>
            <div className="gp-co-secure">
              <span className="gp-row gp-gap-6"><Icon src={`${img}/lock-small.svg`} w={12} />256-bit bank-grade SSL encrypted payment</span>
              <span className="gp-row gp-gap-6"><Icon src={`${img}/refresh.svg`} w={12} />Free cancellation up to 60s after placing order</span>
            </div>
            <div className="gp-co-nearby">
              <span className="gp-co-nearby-icon"><Icon src={`${img}/bike.svg`} w={14} /></span>
              <span>
                <strong>3 couriers nearby in Downtown</strong>
                <span>Instant pickup ready as food leaves oven</span>
              </span>
            </div>
          </aside>
        </div>
      </main>

      <footer className="gp-co-footer">
        <div className="gp-co-footer-cols">
          <div className="gp-co-footer-brand">
            <div className="gp-row gp-gap-8">
              <span className="gp-co-logo gp-co-logo-small"><Icon src={`${img}/logo-utensils-small.svg`} w={14} /></span>
              <strong>GOOD PANDA</strong>
            </div>
            <p>Speed meets freshness. Ultra-fast meals and on-demand grocery delivery straight to your doorstep within 15 minutes.</p>
          </div>
          <div>
            <h4>Guarantees</h4>
            <span className="gp-row gp-gap-6"><span className="gp-co-footer-bolt">⚡</span>15-Minute Express Drop-off</span>
            <span className="gp-row gp-gap-6"><Icon src={`${img}/check.svg`} w={12} />100% Farm Fresh &amp; Checked</span>
            <span className="gp-row gp-gap-6"><Icon src={`${img}/dot-circle.svg`} w={12} />Live Courier Precision Tracking</span>
          </div>
          <div>
            <h4>Help &amp; Services</h4>
            <span>Help Center &amp; Live Chat</span>
            <span>Refund &amp; Cancellation Policy</span>
            <span>Panda Express Pass</span>
          </div>
          <div>
            <h4>Legal &amp; Privacy</h4>
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
            <span>Food Hygiene Disclosures</span>
          </div>
        </div>
        <div className="gp-row gp-between gp-co-footer-bottom">
          <span>© 2024 Good Panda Technologies Inc. All rights reserved.</span>
          <strong>SAFE &amp; ENCRYPTED CHECKOUT</strong>
        </div>
      </footer>
    </div>
  );
}
