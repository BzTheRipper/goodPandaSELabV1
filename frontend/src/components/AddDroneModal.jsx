// AddDroneModal.jsx

function DroneDetailsModal({ drone, onClose, onControl }) {
  const d = drone;
  const rows = [
    ["Type", d.type],
    ["Email", d.email],
    ["Flight time", `${d.flightTime} min`],
    ["Payload", `${d.payloadCapacity} kg`],
    ["Max altitude", `${d.maxAltitude ?? 0} m`],
    ["Size (H×W×L)", `${d.dimensions?.height || 0}×${d.dimensions?.width || 0}×${d.dimensions?.length || 0} cm`],
    ["Added", formatDate(d.createdAt)],
  ];

  return createPortal(
    <div className="drone-overlay" onMouseDown={onClose}>
      <div className="drone-modal" onMouseDown={(e) => e.stopPropagation()}>
        <header className="drone-modal-head">
          <h2>{d.name}</h2>
          <button type="button" className="drone-close" onClick={onClose}><X size={18} /></button>
        </header>

        <div className="drone-pic">
          {d.profilepic ? <img src={d.profilepic} alt="" /> : <Plane size={28} />}
        </div>

        <dl className="drone-details">
          {rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <button className="drone-save" onClick={() => onControl(d)}>
          <Gamepad2 size={18} /> Control from dashboard
        </button>
      </div>
    </div>,
    document.body
  );
}