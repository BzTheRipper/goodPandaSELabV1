// ControlOverlay.jsx
import { useRef, useState } from "react";

const STICK = 44; // joystick-এর ভেতরের গোলের মাপ (px)

/* ---------- Joystick (useRef দিয়ে, re-render ছাড়া) ---------- */
function Joystick({ label, onMove }) {
    const baseRef = useRef(null);
    const stickRef = useRef(null);
    const activeRef = useRef(false);

    const moveStick = (x, y, animate) => {
        const el = stickRef.current;
        el.style.transition = animate ? "transform 0.2s ease-out" : "none";
        el.style.transform = `translate(${x}px, ${y}px)`;
    };

    const update = (e) => {
        const r = baseRef.current.getBoundingClientRect();
        const radius = r.width / 2;
        const max = radius - STICK / 2;
        let dx = e.clientX - (r.left + radius);
        let dy = e.clientY - (r.top + radius);
        const dist = Math.hypot(dx, dy);
        if (dist > max) {
            dx = (dx / dist) * max;
            dy = (dy / dist) * max;
        }
        moveStick(dx, dy, false);
        onMove?.(dx / max, -dy / max); // -1 থেকে 1, উপরে +y
    };

    const release = () => {
        activeRef.current = false;
        baseRef.current.classList.remove("is-active");
        moveStick(0, 0, true);
        onMove?.(0, 0);
    };

    return (
        <div className="ctl-joy">
            <div
                ref={baseRef}
                className="ctl-joy-base"
                onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    activeRef.current = true;
                    baseRef.current.classList.add("is-active");
                    update(e);
                }}
                onPointerMove={(e) => activeRef.current && update(e)}
                onPointerUp={release}
                onPointerCancel={release}
            >
                <div ref={stickRef} className="ctl-joy-stick" />
            </div>
            <span className="ctl-label">{label}</span>
        </div>
    );
}

/* ---------- Arm / Land slider ---------- */
function ArmSlider({ onArm, onLand }) {
    const trackRef = useRef(null);
    const halfRef = useRef(1);
    const fired = useRef(null);
    const [offset, setOffset] = useState(0); // px, উপরে মাইনাস
    const [dragging, setDragging] = useState(false);

    const update = (e) => {
        const r = trackRef.current.getBoundingClientRect();
        const half = r.height / 2 - 24;
        halfRef.current = half;
        const dy = Math.max(-half, Math.min(half, e.clientY - (r.top + r.height / 2)));
        setOffset(dy);

        const ratio = dy / half;
        if (ratio <= -0.9 && fired.current !== "arm") {
            fired.current = "arm";
            onArm?.();
        }
        if (ratio >= 0.9 && fired.current !== "land") {
            fired.current = "land";
            onLand?.();
        }
    };

    const release = () => {
        setDragging(false);
        setOffset(0);
        fired.current = null;
    };

    const ratio = offset / halfRef.current;
    const state = ratio <= -0.25 ? "arm" : ratio >= 0.25 ? "land" : "neutral";

    return (
        <div className="ctl-arm">
            <div
                ref={trackRef}
                className="ctl-arm-track"
                onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragging(true);
                    update(e);
                }}
                onPointerMove={(e) => dragging && update(e)}
                onPointerUp={release}
                onPointerCancel={release}
            >
                <span className="ctl-arm-text is-top">ARM</span>
                <span className="ctl-arm-line" />
                <span className="ctl-arm-text is-bottom">LAND</span>

                <div
                    className="ctl-arm-knob-wrap"
                    style={{
                        transform: `translate(-50%, calc(-50% + ${offset}px))`,
                        transition: dragging ? "none" : "transform 0.25s cubic-bezier(0.3, 1.4, 0.5, 1)",
                    }}
                >
                    <div className={`ctl-arm-knob is-${state}`} />
                </div>
            </div>
            <span className="ctl-label">{state === "neutral" ? "Neutral" : state === "arm" ? "Arm" : "Land"}</span>
        </div>
    );
}

/* ---------- Altitude / Velocity bar ---------- */
function VBar({ label, unit, min, max, step, value, onChange, color }) {
    return (
        <div className="ctl-vbar">
            <span className="ctl-vbar-val" style={{ color }}>
                {value.toFixed(1)}
                <small>{unit}</small>
            </span>
            <input
                type="range"
                className="ctl-vbar-input"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                style={{ accentColor: color }}
            />
            <span className="ctl-label">{label}</span>
        </div>
    );
}

/* ---------- Main ---------- */
export default function ControlOverlay() {
    const [mode, setMode] = useState("autonomous");
    const [altitude, setAltitude] = useState(2);
    const [velocity, setVelocity] = useState(1);
    const manual = mode === "manual";

    return (
        <div className="ctl">
            {/* বাম-উপরে টগল */}
            <div className="ctl-toggle-wrap">
                <button
                    className={`ctl-toggle ${manual ? "is-manual" : "is-auto"}`}
                    onClick={() => setMode(manual ? "autonomous" : "manual")}
                    aria-label="Switch mode"
                >
                    <span className="ctl-toggle-knob" />
                </button>
                <span className="ctl-toggle-text">{manual ? "Manual" : "Autonomous"}</span>
            </div>

            {/* উপরে মাঝে mode লেখা */}
            <div className={`ctl-banner ${manual ? "is-manual" : "is-auto"}`}>
                {manual ? "MANUAL MODE" : "AUTONOMOUS MODE"}
            </div>

            {/* Joystick শুধু manual-এ */}
            {manual && (
                <>
                    <div className="ctl-corner is-left">
                        <Joystick label="Movement" />
                    </div>
                    <div className="ctl-corner is-right">
                        <Joystick label="Yaw / Rotate" />
                    </div>
                </>
            )}

            {/* নিচে মাঝে */}
            <div className="ctl-center">
                <VBar
                    label="Altitude"
                    unit="m"
                    min={0}
                    max={50}
                    step={0.5}
                    value={altitude}
                    onChange={setAltitude}
                    color="#60a5fa"
                />
                <ArmSlider onArm={() => console.log("ARM")} onLand={() => console.log("LAND")} />
                <VBar
                    label="Velocity"
                    unit="m/s"
                    min={0}
                    max={10}
                    step={0.1}
                    value={velocity}
                    onChange={setVelocity}
                    color="#fb923c"
                />
            </div>
        </div>
    );
}