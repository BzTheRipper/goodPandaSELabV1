import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components";
import { useCart } from "../CartContext";
import { money } from "../data";

const img = "/figma/confirmed";

// Shown when someone opens this page without placing an order first (same numbers as Figma).
const sampleOrder = {
  items: [{ id: "chicken-pizza", name: "Chicken Pizza", desc: "Med 12\", Hand-tossed, Jalapeños, + Extra Cheese, Crispy Thin", price: 18.74, qty: 1 }],
  subtotal: 18.74,
  speed: { label: "STANDARD", time: "25 mins", fee: 0 },
  service: 1.85,
  tax: 1.5,
  voucher: 2.99,
  total: 19.1,
  reference: "#GP-84915",
};

// The street-map drawing from Figma, layer by layer (position in percent of the map box).
const mapLayers = [
  { src: "map-0.svg", inset: "0 -4.88%" },
  { src: "map-1.svg", inset: "-5.56% 39.02% -5.56% 14.63%" },
  { src: "map-2.svg", inset: "38.89% -7.32% -5.56% 48.78%" },
  { src: "map-3.svg", inset: "-5.56% 81.71% -5.56% -9.76%" },
  { src: "map-4.svg", inset: "3.97% 53.19% 63.28% 29.26%", rotate: -15 },
  { src: "map-5.svg", inset: "25% 36.59% 19.44% 12.19%" },
  { src: "map-6.svg", inset: "5.56% 45.12% 2.78% 24.39%" },
  { src: "map-7.svg", inset: "61.11% 24.39% 16.67% 48.78%" },
  { src: "map-8.svg", inset: "63.89% 37.8% 31.94% 50%" },
  { src: "map-9.svg", inset: "72.22% 41.46% 22.22% 46.34%" },
  { src: "map-10.svg", inset: "30.56% 52.44% 31.94% 35.37%" },
  { src: "map-11.svg", inset: "29.17% 63.41% 68.06% 34.15%" },
  { src: "map-12.svg", inset: "27.78% 62.2% 66.67% 32.93%" },
  { src: "map-group.svg", inset: "50.28% 53.9% 41.94% 39.27%" },
];

// Order confirmation and live tracking page (Figma 163:2907).
export default function OrderConfirmed() {
  const { lastOrder } = useCart();
  const order = lastOrder ?? sampleOrder;
  const [summaryOpen, setSummaryOpen] = useState(true);
  const itemCount = order.items.reduce((total, item) => total + item.qty, 0);

  return (
    <div className="gp-oc">
      <header className="gp-oc-header">
        <div className="gp-oc-header-inner">
          <div className="gp-row gp-between gp-oc-toprow">
            <Link to="/preview" className="gp-row gp-gap-10">
              <span className="gp-oc-logo"><Icon src={`${img}/paw-logo.svg`} w={17.967} h={15.751} /></span>
              <span>
                <span className="gp-oc-brand-top">GOOD PANDA</span>
                <span className="gp-oc-brand">KITCHEN EXPRESS</span>
              </span>
            </Link>
            <span className="gp-oc-address">
              <span className="gp-oc-green-dot" />
              Delivering to: <strong>124 Park Ave, Apt 4B</strong>
              <span className="gp-oc-change">Change</span>
            </span>
            <div className="gp-row gp-gap-12">
              <span className="gp-oc-icon-button"><Icon src={`${img}/search.svg`} w={12} /></span>
              <span className="gp-oc-icon-button"><Icon src={`${img}/share.svg`} w={10.5} /></span>
              <span className="gp-oc-user"><Icon src={`${img}/user.svg`} w={10.5} h={12} /></span>
            </div>
          </div>
          <div className="gp-row gp-oc-steps">
            <span className="gp-oc-step">1. Cart Items</span>
            <Icon src={`${img}/chevron-right.svg`} w={13} h={8.75} />
            <span className="gp-oc-step">2. Payment &amp; Delivery</span>
            <Icon src={`${img}/chevron-right.svg`} w={13} h={8.75} />
            <span className="gp-oc-step is-active"><span className="gp-oc-step-dot" />3. Live Tracking</span>
          </div>
        </div>
      </header>

      <main className="gp-oc-main">
        <div className="gp-row gp-between">
          <div className="gp-row gp-gap-12">
            <h1 className="gp-oc-title">Live Order Tracking</h1>
            <span className="gp-oc-live"><span className="gp-oc-live-dot" />LIVE UPDATES</span>
          </div>
          <span className="gp-row gp-gap-8 gp-oc-ref">
            Order Reference:
            <span className="gp-oc-ref-code">{order.reference}</span>
          </span>
        </div>

        <div className="gp-oc-layout">
          <div className="gp-oc-left">
            <section className="gp-oc-banner">
              <div className="gp-oc-success">
                <Icon src={`${img}/check-white.svg`} w={15.75} h={11.25} />
                <span className="gp-oc-success-panda">🐼</span>
              </div>
              <div>
                <span className="gp-oc-eta">
                  <Icon src={`${img}/clock.svg`} w={12} />
                  Estimated 12:45 PM (20–25 mins)
                </span>
                <h2 className="gp-oc-confirmed">Order Confirmed! 🐼🎉</h2>
                <p className="gp-oc-banner-text">
                  We have received your order <b>{order.reference}</b>. Guaranteed {order.speed.label.toLowerCase()} slot allocated.
                  <br />
                  The kitchen is crafting your meal with fresh greens!
                </p>
              </div>
            </section>

            <section className="gp-oc-card gp-oc-journey">
              <div className="gp-row gp-between gp-oc-journey-head">
                <div>
                  <h3 className="gp-oc-h3">Live Order Journey</h3>
                  <span className="gp-oc-muted">Real-time status synced with Good Panda Central</span>
                </div>
                <span className="gp-oc-step-count">Step 2 of 4</span>
              </div>

              <ol className="gp-oc-timeline">
                <li className="gp-oc-tl-item">
                  <span className="gp-oc-tl-dot is-done"><Icon src={`${img}/check-step.svg`} w={10.5} h={7.5} /></span>
                  <div className="gp-row gp-between gp-oc-tl-text">
                    <span><strong>1. Order Placed</strong><span>Confirmed by Good Panda Central</span></span>
                    <time>12:12 PM</time>
                  </div>
                </li>
                <li className="gp-oc-tl-item">
                  <span className="gp-oc-tl-dot is-now"><span /></span>
                  <div className="gp-oc-tl-now">
                    <div className="gp-row gp-between">
                      <strong className="gp-row gp-gap-6">2. Preparing in Kitchen <Icon src={`${img}/chef.svg`} w={12.75} h={12} /></strong>
                      <span className="gp-oc-now">NOW</span>
                    </div>
                    <span>Master Chef is slicing farm-fresh ingredients</span>
                    <span className="gp-oc-progress"><span /></span>
                  </div>
                </li>
                <li className="gp-oc-tl-item is-upcoming">
                  <span className="gp-oc-tl-dot"><Icon src={`${img}/scooter.svg`} w={15} h={10.5} /></span>
                  <div className="gp-row gp-between gp-oc-tl-text">
                    <span><strong>3. Out for Delivery</strong><span>Standard Eco-Glide Courier</span></span>
                    <time>~12:35 PM</time>
                  </div>
                </li>
                <li className="gp-oc-tl-item is-later">
                  <span className="gp-oc-tl-dot"><Icon src={`${img}/home.svg`} w={13.502} h={12.002} /></span>
                  <div className="gp-row gp-between gp-oc-tl-text">
                    <span><strong>4. Delivered at Door</strong><span>124 Park Avenue, Apt 4B</span></span>
                    <time>~12:45 PM</time>
                  </div>
                </li>
              </ol>
            </section>

            <section className="gp-oc-card gp-oc-summary">
              <button type="button" className="gp-row gp-between gp-oc-summary-head" onClick={() => setSummaryOpen(!summaryOpen)}>
                <span className="gp-row gp-gap-8">
                  <Icon src={`${img}/receipt.svg`} w={10.5} h={14.014} />
                  <strong>Order Summary</strong>
                  <span className="gp-oc-pill">{itemCount} item{itemCount === 1 ? "" : "s"}</span>
                </span>
                <span className="gp-row gp-gap-8 gp-oc-summary-total">
                  {money(order.total)}
                  <Icon src={`${img}/chevron-up.svg`} w={18.5} h={6} className={summaryOpen ? "" : "gp-flip"} />
                </span>
              </button>

              {summaryOpen && (
                <>
                  {order.items.map((item, index) => (
                    <div className="gp-row gp-between gp-oc-item" key={item.id}>
                      <div className="gp-row gp-gap-12 gp-oc-item-left">
                        <span className="gp-oc-item-qty">{item.qty}</span>
                        <div>
                          <strong>{item.name}</strong>
                          <span className="gp-oc-item-desc">{item.desc}</span>
                          {index === 0 && (
                            <span className="gp-oc-sealed">
                              <Icon src={`${img}/box.svg`} w={7.875} />
                              Thermal Container Sealed
                            </span>
                          )}
                        </div>
                      </div>
                      <strong>{money(item.price * item.qty)}</strong>
                    </div>
                  ))}
                  <div className="gp-oc-lines">
                    <div className="gp-row gp-between"><span>Items Subtotal</span><strong>{money(order.subtotal)}</strong></div>
                    <div className="gp-row gp-between">
                      <span className="gp-row gp-gap-4">
                        {order.speed.label.charAt(0) + order.speed.label.slice(1).toLowerCase()} Delivery ({order.speed.time.replace(" mins", "m")})
                        <Icon src={`${img}/bolt.svg`} w={7.505} h={10.001} />
                      </span>
                      <strong className="gp-oc-green">{order.speed.fee === 0 ? "FREE ($0.00)" : money(order.speed.fee)}</strong>
                    </div>
                    <div className="gp-row gp-between"><span>Service &amp; Packaging</span><strong>{money(order.service)}</strong></div>
                    <div className="gp-row gp-between"><span>Estimated Taxes (8%)</span><strong>{money(order.tax)}</strong></div>
                    <div className="gp-row gp-between gp-oc-promo">
                      <span className="gp-row gp-gap-4"><Icon src={`${img}/ticket.svg`} w={11.25} h={7.5} />Good Panda Green Promo</span>
                      <span>-{money(order.voucher)}</span>
                    </div>
                    <div className="gp-row gp-between gp-oc-payable">
                      <span>TOTAL PAYABLE</span>
                      <strong>{money(order.total)}</strong>
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>

          <div className="gp-oc-right">
            <section className="gp-oc-card gp-oc-map-card">
              <div className="gp-row gp-between gp-oc-map-head">
                <span className="gp-row gp-gap-6"><Icon src={`${img}/bike.svg`} w={17.5} h={12.25} /><strong>Courier 1.2 miles away</strong></span>
                <span className="gp-oc-eco"><Icon src={`${img}/leaf.svg`} w={10} h={8.75} />Fastest eco-route</span>
              </div>
              <div className="gp-oc-map">
                {mapLayers.map((layer) => (
                  <span key={layer.src} className="gp-oc-map-layer" style={{ inset: layer.inset }}>
                    <img src={`${img}/${layer.src}`} alt="" style={layer.rotate ? { transform: `rotate(${layer.rotate}deg)` } : undefined} />
                  </span>
                ))}
                <span className="gp-oc-map-tag gp-oc-map-rider"><span className="gp-oc-green-dot" />Rider Leo • Lime Eco E-Step</span>
                <span className="gp-oc-map-tag gp-oc-map-dest"><Icon src={`${img}/pin.svg`} w={8.25} h={10.979} />Apt 4B Destination</span>
              </div>
              <div className="gp-oc-map-actions">
                <button type="button" className="gp-oc-track">
                  <Icon src={`${img}/map-icon.svg`} w={15.75} h={13.794} />
                  Track on Live Map
                </button>
                <Link to="/preview" className="gp-oc-home-link">Back to Home / Explore More</Link>
              </div>
            </section>

            <section className="gp-oc-shield">
              <span className="gp-oc-shield-icon"><Icon src={`${img}/shield.svg`} w={11.252} h={11.93} /></span>
              <p><b>Panda Shield:</b> Freshness check guaranteed &amp; 100% spill-proof eco sealed packing.</p>
            </section>
          </div>
        </div>
      </main>

      <footer className="gp-oc-footer">
        <div className="gp-row gp-gap-16">
          <span className="gp-row gp-gap-6"><Icon src={`${img}/bottle.svg`} w={5.5} h={11} />Contact-Free Sanitized Packaging</span>
          <span className="gp-row gp-gap-6"><Icon src={`${img}/bolt-footer.svg`} w={8.25} h={11} />Electric Scooter Carbon-Neutral Delivery</span>
        </div>
        <Icon src={`${img}/paw-small.svg`} w={10.98} h={15.126} />
        <div className="gp-row gp-gap-8">
          <span className="gp-oc-muted">Need Assistance?</span>
          <span className="gp-oc-support">Chat with Support</span>
          <span className="gp-oc-pipe">|</span>
          <span className="gp-oc-muted">Order Help Hotline: <b className="gp-oc-mono">(800) 555-PANDA</b></span>
        </div>
      </footer>
    </div>
  );
}
