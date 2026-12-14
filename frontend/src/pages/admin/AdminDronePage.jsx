// AdminDronePage.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import {
    Plus, X, ImagePlus, ArrowLeft, Plane, Clock, Ruler, CalendarDays,
    Pencil, Trash2, Gamepad2, Eye, EyeOff, KeyRound,
    Maximize, BatteryMedium, MoveVertical, Gauge,
} from "lucide-react";
import "./Users.css";
import "./AdminDronePage.css";
import { useDroneState } from "../../store/useDroneStore";
import { useAuthState } from "../../store/useAuthStore";
import ControlOverlay from "../../components/ControlOverlay";
import { getDroneStatus, STATUS_LABEL } from "../../lib/droneStatus";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { MAP_MODES, DEFAULT_CENTER } from "../../lib/mapModes";


const emptyForm = {
    name: "", email: "", password: "", type: "",
    flightTime: "", payloadCapacity: "",
    height: "", width: "", length: "",
    profilepic: "",
    maxAltitude: "",
};

function DroneAvatar({ src, name }) {
    const [broken, setBroken] = useState(false);
    return (
        <div className="owner-avatar">
            {src && !broken
                ? <img src={src} alt={name} onError={() => setBroken(true)} />
                : <Plane strokeWidth={1.6} aria-label={name} />}
        </div>
    );
}

function SkeletonRow() {
    return (
        <li className="owner-row" aria-hidden="true">
            <div className="owner-person">
                <div className="skeleton skeleton-avatar" />
                <div className="skeleton skeleton-line" />
            </div>
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line short" />
        </li>
    );
}

// Closes a popup when Esc is pressed, like the chat popup does.
function useCloseOnEscape(onClose) {
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [onClose]);
}

const formatDate = (date) =>
    date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

const fmt = (v, digits = 1, unit = "") =>
    v === undefined || v === null || Number.isNaN(Number(v)) ? "—" : `${Number(v).toFixed(digits)}${unit}`;

function BatteryIndicator({ value }) {
    const has = value !== undefined && value !== null;
    const v = has ? Math.max(0, Math.min(100, value)) : 0;
    const tone = !has ? "is-none" : v >= 50 ? "is-green" : v >= 30 ? "is-yellow" : "is-red";

    return (
        <span className={`bat ${tone}`} title={has ? `${Math.round(v)}%` : "No data"}>
            <span className="bat-body">
                <span className="bat-fill" style={{ width: `${v}%` }} />
            </span>
            <span className="bat-cap" />
            <span className="bat-text">{has ? `${Math.round(v)}%` : "—"}</span>
        </span>
    );
}

function AddDroneModal({ drone, onClose }) {
    const isEdit = Boolean(drone);
    const [form, setForm] = useState(
        isEdit
            ? {
                ...emptyForm,
                name: drone.name, email: drone.email, type: drone.type,
                flightTime: drone.flightTime, payloadCapacity: drone.payloadCapacity,
                maxAltitude: drone.maxAltitude ?? "",
                height: drone.dimensions?.height ?? "", width: drone.dimensions?.width ?? "",
                length: drone.dimensions?.length ?? "", profilepic: drone.profilepic || "",
            }
            : emptyForm
    );
    const { addDrone, editDrone, isAddingDrone, isEditingDrone } = useDroneState();
    const [showPassword, setShowPassword] = useState(false);
    const saving = isAddingDrone || isEditingDrone;
    useCloseOnEscape(onClose);


    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => setForm((f) => ({ ...f, profilepic: reader.result }));
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const ok = isEdit ? await editDrone(drone._id, form) : await addDrone(form);
        if (ok) onClose();
    };

    return createPortal(
        <div className="drone-overlay" onMouseDown={onClose}>
            <form className="drone-modal" onMouseDown={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
                <header className="drone-modal-head">
                    <h2>{isEdit ? "Edit drone" : "Add drone"}</h2>
                    <button type="button" className="drone-close" onClick={onClose}><X size={18} /></button>
                </header>

                <label className="drone-pic">
                    {form.profilepic ? <img src={form.profilepic} alt="" /> : <ImagePlus size={28} />}
                    <span>Profile picture</span>
                    <input type="file" accept="image/*" hidden onChange={handleImage} />
                </label>

                <div className="drone-fields">
                    <label>Name<input name="name" value={form.name} onChange={update} required /></label>
                    <label>Type<input name="type" value={form.type} onChange={update} placeholder="Quadcopter" required /></label>
                    <label>Email<input name="email" type="email" value={form.email} onChange={update} required /></label>
                    <label>Password
                        <div className="drone-password">
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={form.password}
                                onChange={update}
                                minLength={6}
                                required={!isEdit}
                                placeholder={isEdit ? "••••••••  (unchanged)" : ""}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Show password">
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </label>
                    <label>Flight time (min)<input name="flightTime" type="number" min="0" value={form.flightTime} onChange={update} required /></label>
                    <label>Payload (kg)<input name="payloadCapacity" type="number" min="0" step="0.1" value={form.payloadCapacity} onChange={update} required /></label>
                    <label>Max altitude (m)<input name="maxAltitude" type="number" min="0" value={form.maxAltitude} onChange={update} /></label>
                    <label>Height (cm)<input name="height" type="number" min="0" value={form.height} onChange={update} /></label>
                    <label>Width (cm)<input name="width" type="number" min="0" value={form.width} onChange={update} /></label>
                    <label>Length (cm)<input name="length" type="number" min="0" value={form.length} onChange={update} /></label>
                </div>

                <button type="submit" className="drone-save" disabled={saving}>
                    {saving ? "Saving..." : isEdit ? "Update drone" : "Save drone"}
                </button>
            </form>
        </div>,
        document.body
    );
}

function DroneDetailsModal({ drone, onClose, onControl }) {
    const d = drone;
    const [step, setStep] = useState("idle");
    const { getDronePassword } = useDroneState();
    const [adminPassword, setAdminPassword] = useState("");
    const [password, setPassword] = useState(null);
    const [visible, setVisible] = useState(false);
    const [loadingPw, setLoadingPw] = useState(false);
    useCloseOnEscape(onClose);

    const handleConfirm = async (e) => {
        e.preventDefault();
        setLoadingPw(true);
        const pw = await getDronePassword(d._id, adminPassword);
        setLoadingPw(false);
        if (pw !== null) {
            setPassword(pw);
            setStep("shown");
        }
        setAdminPassword("");
    };

    const handleHide = () => {
        setPassword("");
        setStep("idle");
    };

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

                <div className="drone-pw-box">
                    {step === "idle" && (
                        <button type="button" className="drone-act" onClick={() => setStep("asking")}>
                            <KeyRound size={15} /> Show password
                        </button>
                    )}

                    {step === "asking" && (
                        <form className="drone-pw-ask" onSubmit={handleConfirm}>
                            <label>Enter your password to continue</label>
                            <input
                                type="password"
                                value={adminPassword}
                                onChange={(e) => setAdminPassword(e.target.value)}
                                autoFocus
                                required
                            />
                            <div className="drone-pw-ask-actions">
                                <button type="button" className="drone-act" onClick={() => { setAdminPassword(""); setStep("idle"); }}>
                                    Cancel
                                </button>
                                <button type="submit" className="drone-act drone-act-control" disabled={loadingPw}>
                                    {loadingPw ? "Checking..." : "Confirm"}
                                </button>
                            </div>
                        </form>
                    )}

                    {step === "shown" && (
                        <div className="drone-pw-shown">
                            <input readOnly value={password} />
                            <button type="button" className="drone-act" onClick={handleHide}>
                                <EyeOff size={15} /> Hide password
                            </button>
                        </div>
                    )}
                </div>

                <button className="drone-save" onClick={() => onControl(d)}>
                    <Gamepad2 size={18} /> Control from dashboard
                </button>
            </div>
        </div>,
        document.body
    );
}

function QuickControlModal({ drone, t, now, onClose, onFullControl }) {
    const status = getDroneStatus(t, now);
    const [mapMode, setMapMode] = useState("dark");
    const mode = MAP_MODES[mapMode];
    // Drone-এর live location থাকলে সেখানে, না থাকলে default জায়গায়
    const center = t?.lat && t?.lon ? [t.lat, t.lon] : DEFAULT_CENTER;

    return createPortal(
        <div className="drone-overlay" onMouseDown={onClose}>
            <div className="qc" onMouseDown={(e) => e.stopPropagation()}>
                <header className="qc-head">
                    <div className="qc-title">
                        <span className={`drone-status-dot is-${status}`} data-tip={STATUS_LABEL[status]} tabIndex={0} />
                        <strong>{drone.name}</strong>
                        <small>{drone.type}</small>
                    </div>

                    <div className="qc-stats">
                        <span><BatteryMedium size={14} /> {fmt(t?.battery, 0, "%")}</span>
                        <span><MoveVertical size={14} /> {fmt(t?.alt, 1, " m")}</span>
                        <span><Gauge size={14} /> {fmt(t?.speed, 1, " m/s")}</span>
                    </div>

                    <button type="button" className="qc-close" onClick={onClose} aria-label="Close">
                        <X size={18} />
                    </button>
                </header>

                <div className="qc-stage">
                    <MapContainer center={center} zoom={18} maxZoom={20} zoomControl={false} className="qc-map">
                        <TileLayer
                            key={mapMode}
                            url={mode.url}
                            attribution={mode.attribution}
                            maxZoom={20}
                            maxNativeZoom={mode.nativeZoom}
                        />
                    </MapContainer>

                    <ControlOverlay />

                    {/* ডান-উপরে map mode */}
                    <div className="qc-modes">
                        {Object.entries(MAP_MODES).map(([key, m]) => {
                            const Icon = m.icon;
                            return (
                                <button
                                    key={key}
                                    className={`qc-mode ${mapMode === key ? "is-active" : ""}`}
                                    onClick={() => setMapMode(key)}
                                    title={m.label}
                                >
                                    <Icon size={14} />
                                    <span>{m.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <footer className="qc-foot">
                    <button className="qc-full" onClick={onFullControl}>
                        <Maximize size={16} /> Take full control from dashboard
                    </button>
                </footer>
            </div>
        </div>,
        document.body
    );
}

export default function AdminDronePage() {
    const [showAdd, setShowAdd] = useState(false);
    const { drones, getDrones, isGettingDrones, deleteDrone, telemetry, setTelemetry } = useDroneState();
    const [editingDrone, setEditingDrone] = useState(null);
    const [viewDrone, setViewDrone] = useState(null);
    const socket = useAuthState((s) => s.socket);
    const navigate = useNavigate();
    const [controlDrone, setControlDrone] = useState(null);



    // প্রতি সেকেন্ডে সময় আপডেট (৫ সেকেন্ড data না এলে লাল হবে)
    const [now, setNow] = useState(Date.now());
    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Drone-এর live data শোনো
    useEffect(() => {
        if (!socket) return;
        socket.on("drone-telemetry", setTelemetry);
        return () => socket.off("drone-telemetry", setTelemetry);
    }, [socket, setTelemetry]);


    const handleControl = (drone) => {
        setViewDrone(null);        // details popup খোলা থাকলে বন্ধ করো
        setControlDrone(drone);    // quick control popup খোলো
    };

    const handleFullControl = (drone) => {
        navigate(`/admin_panel/dashboard?drone=${drone._id}`);
    };

    const handleDelete = (drone) => {
        if (window.confirm(`Delete ${drone.name}? This cannot be undone.`)) deleteDrone(drone._id);
    };

    useEffect(() => {
        getDrones();
    }, [getDrones]);

    return (
        <div className="owners-page drones-green">
            <div className="owners-container">
                <Link to="/admin_panel" className="owners-back">
                    <ArrowLeft size={16} /> Back to panel
                </Link>

                <header className="owners-header">
                    <div>
                        <span className="owners-eyebrow">Fleet</span>
                        <h1>Drones</h1>
                        <p>Every drone registered on GoodPanda.</p>
                    </div>
                    <div className="drones-header-actions">
                        {!isGettingDrones && (
                            <div className="owners-count">
                                <Plane size={18} />
                                <span>{drones.length}</span>
                                <small>drones</small>
                            </div>
                        )}
                        <button className="drone-add-btn" onClick={() => setShowAdd(true)}>
                            <Plus size={18} /> Add drone
                        </button>
                    </div>
                </header>

                {!isGettingDrones && drones.length === 0 ? (
                    <div className="owners-empty">
                        <Plane size={56} strokeWidth={1} />
                        <h2>No drones yet</h2>
                        <p>Click “Add drone” to register the first one.</p>
                    </div>
                ) : (
                    <div className="owners-table">
                        <div className="owner-row owner-row-head" aria-hidden="true">
                            <span>Drone</span>
                            <span>Flight · Payload</span>
                            <span>Size (H×W×L)</span>
                            <span>Added</span>
                            <span>Actions</span>
                        </div>

                        <ul className="owners-list">
                            {isGettingDrones
                                ? Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} />)
                                : drones.map((d) => (
                                    <li key={d._id} className="owner-row owner-row-clickable" onClick={() => setViewDrone(d)}>
                                        <div className="owner-person">
                                            <DroneAvatar src={d.profilepic} name={d.name} />
                                            <div className="owner-cell">
                                                <strong title={d.name}>{d.name}</strong>
                                                <span className="owner-badge">{d.type}</span>
                                            </div>
                                        </div>

                                        <div className="owner-cell owner-muted">
                                            <Clock size={15} /> <span>{d.flightTime} min · {d.payloadCapacity} kg</span>
                                        </div>

                                        <div className="owner-cell owner-muted">
                                            <Ruler size={15} />
                                            <span>{d.dimensions?.height || 0}×{d.dimensions?.width || 0}×{d.dimensions?.length || 0} cm</span>
                                        </div>

                                        <div className="owner-cell owner-muted">
                                            <CalendarDays size={15} /> <span>{formatDate(d.createdAt)}</span>
                                        </div>

                                        <div className="drone-row-actions" onClick={(e) => e.stopPropagation()}>
                                            <BatteryIndicator value={telemetry[d._id]?.battery} />
                                            <button className="drone-act drone-act-control" onClick={() => handleControl(d)}>
                                                <Gamepad2 size={15} /> Control
                                            </button>
                                            <button className="drone-act" title="Edit" onClick={() => setEditingDrone(d)}>
                                                <Pencil size={15} />
                                            </button>
                                            <button className="drone-act drone-act-danger" title="Delete" onClick={() => handleDelete(d)}>
                                                <Trash2 size={15} />
                                            </button>
                                            <span
                                                className={`drone-status-dot is-${getDroneStatus(telemetry[d._id], now)}`}
                                                data-tip={STATUS_LABEL[getDroneStatus(telemetry[d._id], now)]}
                                                tabIndex={0}
                                            />
                                        </div>
                                    </li>
                                ))}
                        </ul>
                    </div>
                )}
            </div>

            {showAdd && <AddDroneModal onClose={() => setShowAdd(false)} />}
            {editingDrone && <AddDroneModal drone={editingDrone} onClose={() => setEditingDrone(null)} />}
            {viewDrone && <DroneDetailsModal drone={viewDrone} onClose={() => setViewDrone(null)} onControl={handleControl} />}
            {controlDrone && (
                <QuickControlModal
                    drone={controlDrone}
                    t={telemetry[controlDrone._id]}
                    now={now}
                    onClose={() => setControlDrone(null)}
                    onFullControl={() => handleFullControl(controlDrone)}
                />
            )}
        </div>
    );
}