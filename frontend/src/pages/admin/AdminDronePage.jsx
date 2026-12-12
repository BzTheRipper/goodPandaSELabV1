// AdminDronePage.jsx
import { useState } from "react";
import { createPortal } from "react-dom";
import { Plus, X, ImagePlus } from "lucide-react";
import "./AdminDronePage.css";
import { useDroneState } from "../../store/useDroneStore";

const emptyForm = {
    name: "", email: "", password: "", type: "",
    flightTime: "", payloadCapacity: "",
    height: "", width: "", length: "",
    profilepic: "",
};

function AddDroneModal({ onClose }) {
    const [form, setForm] = useState(emptyForm);
    const { addDrone, isAddingDrone } = useDroneState();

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
        const ok = await addDrone(form);
        if (ok) onClose();
    };

    return createPortal(
        <div className="drone-overlay" onMouseDown={onClose}>
            <form className="drone-modal" onMouseDown={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
                <header className="drone-modal-head">
                    <h2>Add drone</h2>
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
                    <label>Password<input name="password" type="password" value={form.password} onChange={update} minLength={6} required /></label>
                    <label>Flight time (min)<input name="flightTime" type="number" min="0" value={form.flightTime} onChange={update} required /></label>
                    <label>Payload (kg)<input name="payloadCapacity" type="number" min="0" step="0.1" value={form.payloadCapacity} onChange={update} required /></label>
                    <label>Height (cm)<input name="height" type="number" min="0" value={form.height} onChange={update} /></label>
                    <label>Width (cm)<input name="width" type="number" min="0" value={form.width} onChange={update} /></label>
                    <label>Length (cm)<input name="length" type="number" min="0" value={form.length} onChange={update} /></label>
                </div>

                <button type="submit" className="drone-save" disabled={isAddingDrone}>
                    {isAddingDrone ? "Saving..." : "Save drone"}
                </button>
            </form>
        </div>,
        document.body
    );
}

export default function AdminDronePage() {
    const [showAdd, setShowAdd] = useState(false);

    return (
        <div className="drone-page">
            <div className="drone-page-head">
                <h1>Drones</h1>
                <button className="drone-add-btn" onClick={() => setShowAdd(true)}>
                    <Plus size={18} /> Add drone
                </button>
            </div>

            {showAdd && <AddDroneModal onClose={() => setShowAdd(false)} />}
        </div>
    );
}