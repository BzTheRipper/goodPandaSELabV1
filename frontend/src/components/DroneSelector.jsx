// DroneSelector.jsx
import { useEffect, useMemo, useState } from "react";
import { Plane } from "lucide-react";


export default function DroneSelector({ drones, isLoading, selectedIds, onChange, telemetry = {} }) {
  const [type, setType] = useState("");
  const [count, setCount] = useState("");
  const [status, setStatus] = useState("all"); // all | online | offline

  // প্রতি সেকেন্ডে সময় আপডেট, যাতে data বন্ধ হলে ৫ সেকেন্ড পরে লাল হয়ে যায়
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // online | idle | offline
  const getStatus = (id) => {
    const t = telemetry[id];
    if (!t || now - t.ts >= 5000) return "offline";
    if (t.currentStatus === "online") return "online";
    if (t.currentStatus === "idle") return "idle";
    return "offline";
  };

  const STATUS_LABEL = { online: "Online", idle: "Idle", offline: "Offline" };

  // সব আলাদা type-এর list
  const types = useMemo(
    () => [...new Set(drones.map((d) => d.type).filter(Boolean))].sort(),
    [drones]
  );

  // Type অনুযায়ী যেগুলো দেখাবে
  const visible = drones.filter((d) => {
    if (type && d.type !== type) return false;
    if (status !== "all" && getStatus(d._id) !== status) return false;
    return true;
  });


  const n = Number(count);
  const invalid = count !== "" && (!Number.isInteger(n) || n < 1);
  const tooMany = count !== "" && !invalid && n > visible.length;

  const selectFirstN = () => {
    if (count === "" || invalid || tooMany) return;
    onChange(visible.slice(0, n).map((d) => d._id));
  };

  const toggle = (id) =>
    onChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);

  return (
    <div className="sel">
      {/* Type */}
      <label className="sel-label">Type</label>
      <select className="sel-input" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">All types ({drones.length})</option>
        {types.map((t) => (
          <option key={t} value={t}>
            {t} ({drones.filter((d) => d.type === t).length})
          </option>
        ))}
      </select>
      <label className="sel-label">Status</label>
      <select className="sel-input" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="all">Show all</option>
        <option value="online">Only online</option>
        <option value="idle">Only idle</option>
        <option value="offline">Only offline</option>
      </select>

      {/* কয়টা select করবে */}
      <label className="sel-label">Select first</label>
      <div className="sel-row">
        <input
          className="sel-input"
          type="number"
          min="1"
          placeholder={`1 – ${visible.length}`}
          value={count}
          onChange={(e) => setCount(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && selectFirstN()}
        />
        <button className="sel-btn" onClick={selectFirstN} disabled={count === "" || invalid || tooMany}>
          Select
        </button>
      </div>

      {invalid && <p className="sel-warn">Enter a whole number, 1 or more.</p>}
      {tooMany && (
        <p className="sel-warn">
          {type || "All types"} has only {visible.length} drone{visible.length === 1 ? "" : "s"}.
          Enter {visible.length} or less.
        </p>
      )}

      {/* Selected হিসাব */}
      <div className="sel-summary">
        <span>{selectedIds.length} selected</span>
        {selectedIds.length > 0 && (
          <button className="sel-clear" onClick={() => onChange([])}>Clear</button>
        )}
      </div>

      {/* Checkbox list */}
      {isLoading ? (
        <p className="dash-muted">Loading drones...</p>
      ) : visible.length === 0 ? (
        <p className="dash-muted">No drones found.</p>
      ) : (
        <ul className="sel-list">
          {visible.map((d) => {
            const checked = selectedIds.includes(d._id);
            return (
              <li key={d._id}>
                <label className={`sel-item ${checked ? "is-checked" : ""}`}>
                  <input type="checkbox" checked={checked} onChange={() => toggle(d._id)} />
                  <span className="sel-avatar">
                    {d.profilepic ? <img src={d.profilepic} alt="" /> : <Plane size={14} />}
                  </span>
                  <span className="sel-text">
                    <strong>{d.name}</strong>
                    <small>{d.type}</small>
                  </span>
                  <span
                    className={`sel-dot is-${getStatus(d._id)}`}
                    data-tip={STATUS_LABEL[getStatus(d._id)]}
                    tabIndex={0}
                    onClick={(e) => e.preventDefault()}
                  />
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}