// restaurant-owner/Orders.jsx
// Today's orders for the owner. An order moves through steps:
// New (pending) -> Preparing -> Ready -> Delivered. The owner can also reject a new order.
// Uses sample data for now.
import { useState } from "react";
import { CheckCheck, ClipboardList, MapPin } from "lucide-react";
import OwnerPageHeader from "./OwnerPageHeader";
import { sampleOrders, taka } from "./sampleData";

// ---------- Part 1: what each status looks like, and what the next step is ----------
const statusInfo = {
  pending: { label: "New", badge: "op-badge-amber", next: "preparing", nextLabel: "Accept" },
  preparing: { label: "Preparing", badge: "op-badge-blue", next: "ready", nextLabel: "Mark ready" },
  ready: { label: "Ready", badge: "op-badge-green", next: "delivered", nextLabel: "Hand to delivery" },
  delivered: { label: "Delivered", badge: "op-badge-grey" },
  cancelled: { label: "Rejected", badge: "op-badge-red" },
};

const tabs = [
  { id: "pending", label: "New" },
  { id: "preparing", label: "Preparing" },
  { id: "ready", label: "Ready" },
  { id: "done", label: "Done" }, // delivered + rejected
];

const orderTotal = (order) => order.items.reduce((sum, item) => sum + item.qty * item.price, 0);
const isInTab = (order, tab) =>
  tab === "done" ? order.status === "delivered" || order.status === "cancelled" : order.status === tab;

// ---------- Part 2: one order card ----------
function OrderCard({ order, onMove }) {
  const info = statusInfo[order.status];

  return (
    <article className="op-card op-order">
      <div className="op-order-who">
        <strong>#{order.code} · {order.customer}</strong>
        <span><MapPin size={13} aria-hidden="true" /> {order.address}</span>
        <span>{order.minutesAgo} min ago</span>
      </div>

      <ul className="op-order-items">
        {order.items.map((item) => (
          <li key={item.name}>
            <span>{item.qty} × {item.name}</span>
            <span>{taka(item.qty * item.price)}</span>
          </li>
        ))}
        <li className="total"><span>Total</span><span>{taka(orderTotal(order))}</span></li>
      </ul>

      <div className="op-order-side">
        <span className={`op-badge ${info.badge}`}>{info.label}</span>
        {info.next && (
          <div className="op-order-buttons">
            {order.status === "pending" && (
              <button type="button" className="button button-small button-outline" onClick={() => onMove(order._id, "cancelled")}>
                Reject
              </button>
            )}
            <button type="button" className="button button-small button-primary" onClick={() => onMove(order._id, info.next)}>
              {info.nextLabel}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

// ---------- Part 3: the page itself ----------
export default function Orders() {
  const [orders, setOrders] = useState(sampleOrders);
  const [tab, setTab] = useState("pending");

  const moveOrder = (id, newStatus) =>
    setOrders(orders.map((o) => (o._id === id ? { ...o, status: newStatus } : o)));

  // The "Accept all orders" button from the design: every New order goes to Preparing.
  const acceptAll = () =>
    setOrders(orders.map((o) => (o.status === "pending" ? { ...o, status: "preparing" } : o)));

  const count = (id) => orders.filter((o) => isInTab(o, id)).length;
  const shown = orders.filter((o) => isInTab(o, tab));
  const todaysRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + orderTotal(o), 0);

  return (
    <div className="op-page">
      <div className="op-container">
        <OwnerPageHeader eyebrow="Kitchen" title="Today's orders" description="Accept new orders and move them along as the kitchen works.">
          <button type="button" className="button button-small button-primary" onClick={acceptAll} disabled={count("pending") === 0}>
            <CheckCheck size={18} /> Accept all orders ({count("pending")})
          </button>
        </OwnerPageHeader>

        <div className="op-summary">
          <div className="op-card op-summary-card"><span>New</span><strong>{count("pending")}</strong></div>
          <div className="op-card op-summary-card"><span>Preparing</span><strong>{count("preparing")}</strong></div>
          <div className="op-card op-summary-card"><span>Ready</span><strong>{count("ready")}</strong></div>
          <div className="op-card op-summary-card"><span>Today's sales</span><strong>{taka(todaysRevenue)}</strong></div>
        </div>

        <div className="op-toolbar">
          <div className="op-tabs" role="group" aria-label="Order status">
            {tabs.map(({ id, label }) => (
              <button key={id} type="button" className={`op-tab ${tab === id ? "active" : ""}`} onClick={() => setTab(id)} aria-pressed={tab === id}>
                {label}<small>{count(id)}</small>
              </button>
            ))}
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="op-empty">
            <ClipboardList size={48} strokeWidth={1.2} />
            <h2>Nothing here</h2>
            <p>No orders in this step right now.</p>
          </div>
        ) : (
          <div className="op-order-list">
            {shown.map((order) => <OrderCard key={order._id} order={order} onMove={moveOrder} />)}
          </div>
        )}
      </div>
    </div>
  );
}
