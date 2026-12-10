import { Link, useNavigate } from "react-router-dom";
import { Icon } from "../components";
import { useCart } from "../CartContext";
import { recommendations, money } from "../data";

const img = "/figma/cart";
const DRONE_FEE = 4.5;
const SEALING_FEE = 1.5;

// Cart page. With items it follows Figma 182:329; with an empty cart it follows Figma 182:2.
export default function Cart() {
  const { items, count, subtotal, addItem, changeQty, removeItem } = useCart();
  const navigate = useNavigate();
  const empty = items.length === 0;
  const fees = empty ? 0 : DRONE_FEE + SEALING_FEE;
  const total = subtotal + fees;

  return (
    <div className="gp-cart">
      <header className="gp-cart-header">
        <div className="gp-row gp-gap-24">
          <Link to="/preview" className="gp-row gp-gap-12">
            <img className="gp-cart-logo" src={`${img}/logo.png`} alt="" />
            <span className="gp-cart-brand">GoodPanda</span>
          </Link>
          <span className="gp-cart-header-divider" />
          <span className="gp-cart-online"><span className="gp-cart-online-dot" />SYS_ONLINE</span>
        </div>
        <nav className="gp-row gp-gap-8 gp-cart-nav">
          <span>Station Stock</span>
          <span>Fleet Dispatch</span>
          <span>Flight Corridors</span>
          <span>Maintenance</span>
          <span className="gp-cart-nav-active">Cart / Orders</span>
        </nav>
        <div className="gp-row gp-gap-16">
          <span className="gp-cart-zone"><span>ZONE</span><strong>ALPHA-09</strong></span>
          <span className="gp-cart-user"><Icon src={`${img}/user.svg`} w={12} /></span>
        </div>
      </header>

      <main className="gp-cart-main">
        <div className="gp-row gp-between gp-cart-titlebar">
          <div>
            <div className="gp-row gp-gap-8">
              <button type="button" className="gp-cart-back" onClick={() => navigate(-1)} aria-label="Back">
                <Icon src={`${img}/arrow-left.svg`} w={12} />
              </button>
              <span className="gp-mono-label">DISPATCH DISH HUB // PAYLOAD STAGING</span>
            </div>
            <div className="gp-row gp-gap-12 gp-cart-title-row">
              <h1 className="gp-cart-title">Your Cart</h1>
              <span className="gp-cart-payloads">{count} ACTIVE PAYLOAD{count === 1 ? "" : "S"}</span>
            </div>
            <p className="gp-cart-subtitle">Review selected dishes and drone payload packaging before dispatch.</p>
          </div>
          <div className="gp-cart-corridor">
            <Icon src={`${img}/plane.svg`} w={17.233} h={15.125} />
            <span>
              <span className="gp-mono-label">CORRIDOR STATUS</span>
              <strong>SKYWAY ALPHA-09 ACTIVE</strong>
            </span>
          </div>
        </div>

        <div className="gp-cart-layout">
          <div className="gp-cart-left">
            {empty ? (
              <section className="gp-cart-card gp-cart-empty">
                <div className="gp-cart-empty-glow" />
                <div className="gp-cart-empty-pod">
                  <Icon src={`${img}/empty-pod.svg`} w={48} />
                  <span className="gp-cart-empty-count">0</span>
                </div>
                <h2>Your cart is currently empty</h2>
                <p>
                  Looks like you haven't added any dishes or flight pods yet. Explore our
                  <br />
                  gourmet drone-delivered menu to start building your order.
                </p>
                <Link to="/preview/restaurants/artisan-pizza-lab" className="gp-cart-green-button gp-cart-explore">
                  Explore Menu &amp; Marketplace
                  <Icon src={`${img}/arrow-right.svg`} w={12} />
                </Link>
                <div className="gp-row gp-gap-16 gp-cart-empty-foot">
                  <span>PAYLOAD CAPACITY: 3.5 KG RESERVED</span>
                  <span className="gp-cart-empty-bullet" />
                  <span>COLD/HEAT BAY DUAL-CORE</span>
                </div>
              </section>
            ) : (
              <section className="gp-cart-card gp-cart-pod">
                <div className="gp-row gp-between gp-cart-pod-head">
                  <span className="gp-row gp-gap-8">
                    <Icon src={`${img}/box.svg`} w={13.5} h={15} />
                    <span className="gp-mono-label">STAGED PAYLOAD CONTAINER // POD 01</span>
                  </span>
                  <span className="gp-cart-bay">BAY A-04 ALLOCATED</span>
                </div>

                {items.map((item) => (
                  <div className="gp-row gp-between gp-cart-item" key={item.id}>
                    <div className="gp-row gp-gap-16">
                      <div className="gp-cart-item-photo">
                        <img src={item.image} alt={item.name} />
                        <span className="gp-cart-temp is-cold">4°C</span>
                      </div>
                      <div className="gp-cart-item-info">
                        <div className="gp-row gp-gap-6">
                          <span className="gp-cart-cryo">CRYO-BAY</span>
                          <span className="gp-cart-dot-blue">•</span>
                          <span className="gp-cart-tiny">420g PAYLOAD</span>
                        </div>
                        <h3>{item.name}</h3>
                        <p>{item.desc}</p>
                        <span className="gp-row gp-gap-8 gp-cart-ready">
                          <Icon src={`${img}/snowflake.svg`} w={12.5} />
                          Chilled 4°C Cryo Pod Ready
                        </span>
                      </div>
                    </div>
                    <div className="gp-cart-item-side">
                      <strong className="gp-cart-item-price">{money(item.price * item.qty)}</strong>
                      <div className="gp-row gp-gap-12">
                        <div className="gp-cart-stepper">
                          <button type="button" onClick={() => changeQty(item.id, -1)} aria-label="One less">
                            <Icon src={`${img}/minus.svg`} w={9.333} h={1.333} />
                          </button>
                          <span>{item.qty}</span>
                          <button type="button" onClick={() => changeQty(item.id, 1)} aria-label="One more">
                            <Icon src={`${img}/plus.svg`} w={9.333} />
                          </button>
                        </div>
                        <button type="button" className="gp-cart-delete" onClick={() => removeItem(item.id)} aria-label="Remove">
                          <Icon src={`${img}/trash.svg`} w={12} h={13.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="gp-row gp-between gp-cart-pod-foot">
                  <span className="gp-row gp-gap-8"><span className="gp-cart-green-dot" />PAYLOAD SECURED: READY FOR RAPID SKYDROP DISPATCH</span>
                  <strong>EST. FLIGHT TIME: 8 MINS</strong>
                </div>
              </section>
            )}

            <section>
              <div className="gp-row gp-between gp-cart-recs-head">
                <div className="gp-row gp-gap-12">
                  <h2 className="gp-cart-h2">Popular Recommendations</h2>
                  <span className="gp-cart-quick">QUICK ADD</span>
                </div>
                <Link to="/preview/restaurants/artisan-pizza-lab" className="gp-row gp-gap-4 gp-cart-full-menu">
                  Full Menu <Icon src={`${img}/chevron-right.svg`} w={4.933} h={8} />
                </Link>
              </div>
              <div className="gp-cart-recs">
                {recommendations.map((rec) => (
                  <article className="gp-cart-card gp-cart-rec" key={rec.id}>
                    <div className="gp-row gp-gap-16 gp-cart-rec-top">
                      <div className="gp-cart-rec-photo">
                        <img src={rec.image} alt={rec.name} className={rec.wideImage ? "is-wide" : ""} />
                        <span className={`gp-cart-temp ${rec.cold ? "is-cold" : ""}`}>{rec.temp}</span>
                      </div>
                      <div>
                        <div className="gp-row gp-gap-6">
                          <span className="gp-cart-tiny">{rec.type}</span>
                          <span className={rec.cold ? "gp-cart-dot-blue" : "gp-cart-dot-green"}>•</span>
                          <span className="gp-cart-tiny">{rec.station}</span>
                        </div>
                        <h3>{rec.name}</h3>
                        <p>{rec.line}</p>
                        <strong className="gp-cart-rec-price">{money(rec.price)}</strong>
                      </div>
                    </div>
                    <div className="gp-row gp-between">
                      <span className="gp-row gp-gap-4 gp-cart-feature">
                        <Icon src={rec.featureIcon} w={rec.iw} h={rec.ih} />
                        {rec.feature}
                      </span>
                      <button type="button" className="gp-cart-quick-add" onClick={() => addItem(rec)} aria-label={`Add ${rec.name}`}>
                        <img src={`${img}/add-to-cart.png`} alt="" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="gp-cart-right">
            <section className="gp-cart-card gp-cart-summary">
              <div className="gp-row gp-between">
                <h2 className="gp-cart-h2">Order Summary</h2>
                <span className="gp-cart-mono-sm">NODE: SGP-01</span>
              </div>
              <div className="gp-cart-lines">
                <div className="gp-row gp-between"><span>Items ({count})</span><strong>{money(subtotal)}</strong></div>
                <div className="gp-row gp-between">
                  <span className="gp-row gp-gap-6">Autonomous Drone Flight Fee <Icon src={`${img}/help.svg`} w={11.667} /></span>
                  <strong>{money(empty ? 0 : DRONE_FEE)}</strong>
                </div>
                <div className="gp-row gp-between">
                  <span className="gp-row gp-gap-6">Thermal Bay Sealing <Icon src={`${img}/help.svg`} w={11.667} /></span>
                  <strong>{money(empty ? 0 : SEALING_FEE)}</strong>
                </div>
              </div>
              <div className="gp-row gp-between gp-cart-total">
                <span>
                  <span className="gp-mono-label">ESTIMATED TOTAL</span>
                  <span className="gp-cart-total-note">Taxes included at dispatch</span>
                </span>
                <strong>{money(total)}</strong>
              </div>
              {empty ? (
                <span className="gp-cart-checkout is-disabled">
                  <Icon src={`${img}/lock-disabled.svg`} w={12} h={15.75} />
                  Proceed to Checkout
                </span>
              ) : (
                <Link to="/preview/checkout" className="gp-cart-checkout">
                  <Icon src={`${img}/lock.svg`} w={12} h={15.75} />
                  Proceed to Checkout
                  <Icon src={`${img}/arrow-right.svg`} w={12} />
                </Link>
              )}
              <div className="gp-cart-certified">
                <Icon src={`${img}/badge-check.svg`} w={18.333} h={19.5} />
                <span>
                  <span className="gp-cart-certified-title">AEROSPACE CERTIFIED</span>
                  <span>100% Carbon Neutral Drone Delivery • SkyDrop<br />Route Guaranteed within ±45s ETA.</span>
                </span>
              </div>
            </section>

            <section className="gp-cart-card gp-cart-bay-card">
              <div className="gp-row gp-between">
                <span className="gp-mono-label">DISPATCH BAY READINESS</span>
                <strong className="gp-cart-bay-ready">BAY A-04 READY</strong>
              </div>
              <div className="gp-row gp-gap-8">
                <div className="gp-cart-sensor"><span>POD SENSORS</span><strong>CALIBRATED</strong></div>
                <div className="gp-cart-sensor"><span>WIND SHEAR</span><strong>2.4 KTS (OPTIMAL)</strong></div>
              </div>
            </section>
          </aside>
        </div>
      </main>

      <footer className="gp-row gp-between gp-cart-footer">
        <div className="gp-row gp-gap-24">
          <span className="gp-row gp-gap-8"><span className="gp-cart-green-dot" /><strong>TELEMETRY NODE: SGP-01</strong></span>
          <span>GPS FIX: RTK-LOCK [3D]</span>
        </div>
        <div className="gp-row gp-gap-24">
          <span className="gp-row gp-gap-8"><span className="gp-mono-label">SYS LATENCY:</span><strong className="gp-cart-latency">18ms</strong></span>
          <span className="gp-row gp-gap-8"><span className="gp-mono-label">AIRSPACE:</span><span>CLEAR / 400FT</span></span>
        </div>
      </footer>
    </div>
  );
}
