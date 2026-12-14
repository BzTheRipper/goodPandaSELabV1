// AdminDronePage.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { Plus, X, ImagePlus, ArrowLeft, Plane, Clock, Ruler, CalendarDays, Pencil, Trash2, Gamepad2, Eye, EyeOff, KeyRound } from "lucide-react";
import "./Users.css";
import "./AdminDronePage.css";
import { useDroneState } from "../../store/useDroneStore";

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

    const handleShowPassword = async () => {
        setLoadingPw(true);
        const pw = await getDronePassword(d._id);
        setLoadingPw(false);
        if (pw !== null) setPassword(pw);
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

export default function AdminDronePage() {
    const [showAdd, setShowAdd] = useState(false);
    const { drones, getDrones, isGettingDrones, deleteDrone } = useDroneState();
    const [editingDrone, setEditingDrone] = useState(null);
    const [viewDrone, setViewDrone] = useState(null);

    const handleControl = (drone) => {
        console.log("Control drone:", drone._id);   // পরের ধাপে dashboard-এ নিয়ে যাব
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
                                            <button className="drone-act drone-act-control" onClick={() => handleControl(d)}>
                                                <Gamepad2 size={15} /> Control
                                            </button>
                                            <button className="drone-act" title="Edit" onClick={() => setEditingDrone(d)}>
                                                <Pencil size={15} />
                                            </button>
                                            <button className="drone-act drone-act-danger" title="Delete" onClick={() => handleDelete(d)}>
                                                <Trash2 size={15} />
                                            </button>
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
        </div>
    );
}