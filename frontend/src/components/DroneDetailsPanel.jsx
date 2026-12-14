// DroneDetailsPanel.jsx
import { useEffect, useState } from "react";
import { Plane, ArrowLeft, AlertTriangle } from "lucide-react";

const OFFLINE_AFTER = 5000; // ৫ সেকেন্ড data না এলে offline

const fmt = (v, digits = 1, unit = "") =>
  v === undefined || v === null || Number.isNaN(Number(v)) ? "—" : `${Number(v).toFixed(digits)}${unit}`;

// প্রতি সেকেন্ডে নতুন করে আঁকার জন্য ("3s ago" আপডেট হবে)
function useNow() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const isOnline = (t, now) => Boolean(t && now - t.ts < OFFLINE_AFTER);
const ago = (t, now) => (t ? `${Math.max(0, Math.round((now - t.ts) / 1000))}s ago` : "never");

function getAlerts(drone, t, now) {
  const list = [];
  if (!isOnline(t, now)) list.push({ level: "red", text: "No signal" });
  if (t?.battery !== undefined && t.battery < 20) list.push({ level: "red", text: `Battery ${Math.round(t.battery)}%` });
  if (t?.alt !== undefined && drone.maxAltitude && t.alt >= drone.maxAltitude * 0.9)
    list.push({ level: "amber", text: "Near max altitude" });
  return list;
}

function BatteryBar({ value }) {
  const v = Math.max(0, Math.min(100, value ?? 0));
  const tone = v < 20 ? "is-low" : v < 50 ? "is-mid" : "is-high";
  return (
    <div className="dp-bar">
      <div className={`dp-bar-fill ${tone}`} style={{ width: `${v}%` }} />
    </div>
  );
}

function Avatar({ drone, size = 36 }) {
  return (
    <span className="dp-avatar" style={{ width: size, height: size }}>
      {drone.profilepic ? <img src={drone.profilepic} alt="" /> : <Plane size={size * 0.45} />}
    </span>
  );
}

/* ---------- একটা drone ---------- */
function SingleView({ drone, t, now, onBack }) {
  const online = isOnline(t, now);
  const alerts = getAlerts(drone, t, now);

  return (
    <div className="dp">
      {onBack && (
        <button className="dp-back" onClick={onBack}>
          <ArrowLeft size={14} /> All selected
        </button>
      )}

      <div className="dp-head">
        <Avatar drone={drone} size={44} />
        <div className="dp-head-text">
          <strong>{drone.name}</strong>
          <small>{drone.type}</small>
        </div>
        <span className={`dp-status ${online ? "is-online" : "is-offline"}`}>
          {online ? "ONLINE" : "OFFLINE"}
        </span>
      </div>

      {alerts.length > 0 && (
        <div className="dp-alerts">
          {alerts.map((a) => (
            <p key={a.text} className={`dp-alert is-${a.level}`}>
              <AlertTriangle size={13} /> {a.text}
            </p>
          ))}
        </div>
      )}

      <p className="dp-section">Battery</p>
      <div className="dp-battery">
        <BatteryBar value={t?.battery} />
        <span>{fmt(t?.battery, 0, "%")}</span>
      </div>

      <p className="dp-section">Flight</p>
      <dl className="dp-grid">
        <div><dt>Altitude</dt><dd>{fmt(t?.alt, 1, " m")}</dd></div>
        <div><dt>Speed</dt><dd>{fmt(t?.speed, 1, " m/s")}</dd></div>
        <div><dt>Heading</dt><dd>{fmt(t?.heading, 0, "°")}</dd></div>
        <div><dt>Max alt</dt><dd>{fmt(drone.maxAltitude, 0, " m")}</dd></div>
      </dl>

      <p className="dp-section">Location</p>
      <dl className="dp-grid">
        <div><dt>Latitude</dt><dd>{fmt(t?.lat, 6)}</dd></div>
        <div><dt>Longitude</dt><dd>{fmt(t?.lon, 6)}</dd></div>
      </dl>

      <p className="dp-updated">Last update: {ago(t, now)}</p>
    </div>
  );
}

/* ---------- অনেকগুলো drone ---------- */
function FleetView({ drones, telemetry, now, onOpen }) {
  const rows = drones.map((d) => {
    const t = telemetry[d._id];
    return { d, t, online: isOnline(t, now), alerts: getAlerts(d, t, now) };
  });

  const onlineCount = rows.filter((r) => r.online).length;
  const withBattery = rows.filter((r) => r.t?.battery !== undefined);
  const avgBattery = withBattery.length
    ? withBattery.reduce((sum, r) => sum + r.t.battery, 0) / withBattery.length
    : undefined;
  const lowest = withBattery.sort((a, b) => a.t.battery - b.t.battery)[0];
  const alertRows = rows.filter((r) => r.alerts.length > 0);

  // Alert থাকা drone আগে
  const sorted = [...rows].sort((a, b) => b.alerts.length - a.alerts.length);

  return (
    <div className="dp">
      <div className="dp-summary">
        <div><strong>{drones.length}</strong><small>Selected</small></div>
        <div><strong className="is-green">{onlineCount}</strong><small>Online</small></div>
        <div><strong className="is-red">{drones.length - onlineCount}</strong><small>Offline</small></div>
        <div><strong>{fmt(avgBattery, 0, "%")}</strong><small>Avg battery</small></div>
      </div>

      {lowest && (
        <p className="dp-lowest">
          Lowest battery: <b>{lowest.d.name}</b> ({fmt(lowest.t.battery, 0, "%")})
        </p>
      )}

      {alertRows.length > 0 && (
        <>
          <p className="dp-section">Alerts ({alertRows.length})</p>
          <div className="dp-alerts">
            {alertRows.map((r) => (
              <p key={r.d._id} className={`dp-alert is-${r.alerts[0].level}`}>
                <AlertTriangle size={13} /> <b>{r.d.name}</b> — {r.alerts.map((a) => a.text).join(", ")}
              </p>
            ))}
          </div>
        </>
      )}

      <p className="dp-section">Drones</p>
      <ul className="dp-rows">
        {sorted.map(({ d, t, online }) => (
          <li key={d._id} className="dp-row" onClick={() => onOpen(d._id)}>
            <span className={`dp-dot ${online ? "is-online" : "is-offline"}`} />
            <span className="dp-row-name">{d.name}</span>
            <span className="dp-row-bat">
              <BatteryBar value={t?.battery} />
              <small>{fmt(t?.battery, 0, "%")}</small>
            </span>
            <span className="dp-row-alt">{fmt(t?.alt, 0, "m")}</span>
            <span className="dp-row-ago">{ago(t, now)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Main ---------- */
export default function DroneDetailsPanel({ drones, telemetry }) {
  const now = useNow();
  const [focusId, setFocusId] = useState(null);

  if (drones.length === 0) {
    return <p className="dash-muted">Select a drone from the left to see its live data.</p>;
  }

  if (drones.length === 1) {
    return <SingleView drone={drones[0]} t={telemetry[drones[0]._id]} now={now} />;
  }

  const focused = drones.find((d) => d._id === focusId);
  if (focused) {
    return <SingleView drone={focused} t={telemetry[focused._id]} now={now} onBack={() => setFocusId(null)} />;
  }

  return <FleetView drones={drones} telemetry={telemetry} now={now} onOpen={setFocusId} />;
}