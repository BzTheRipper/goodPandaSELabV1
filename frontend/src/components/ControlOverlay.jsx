// ControlOverlay.jsx
import { useEffect, useRef, useState } from "react";

const STICK = 44; // joystick-এর ভেতরের গোলের মাপ (px)

// ৪টা flight mode, ক্রম অনুযায়ী
const FLIGHT_MODES = [
    { key: "STABILIZE", label: "Stabilize", color: "#ef4444" }, // লাল
    { key: "ALT_HOLD", label: "Alt Hold", color: "#f97316" }, // কমলা
    { key: "LOITER", label: "Loiter", color: "#a855f7" }, // বেগুনি
    { key: "GUIDED", label: "Guided", color: "#22c55e" }, // সবুজ
];

// মাঝখানের এতটুকু নড়াচড়া উপেক্ষা করো (হাত কাঁপলে যেন command না যায়)
const DEAD = 0.3;

const toDirs = (x, y, names) => {
    const dirs = [];
    if (y > DEAD) dirs.push(names.up);
    if (y < -DEAD) dirs.push(names.down);
    if (x < -DEAD) dirs.push(names.left);
    if (x > DEAD) dirs.push(names.right);


    return dirs;
};

const LEFT_NAMES = { up: "forward", down: "backward", left: "left", right: "right" };
const RIGHT_NAMES = { up: "up", down: "down", left: "rotate_left", right: "rotate_right" };

// ArduPilot RC PWM: সর্বনিম্ন, মাঝখান, সর্বোচ্চ
const PWM_MIN = 1100;
const PWM_MID = 1500;
const PWM_MAX = 1900;

const toPwm = (v, invert = false) => {
    const a = Math.abs(v);
    if (a <= DEAD) return PWM_MID;
    const offset = Math.round(((a - DEAD) / (1 - DEAD)) * (PWM_MAX - PWM_MID));
    const sign = (v > 0) !== invert ? 1 : -1;
    return Math.min(PWM_MAX, Math.max(PWM_MIN, PWM_MID + sign * offset));
};

/* ---------- Joystick (useRef দিয়ে, re-render ছাড়া) ---------- */
function Joystick({ label, onMove, stickyY = false }) {
    const baseRef = useRef(null);
    const stickRef = useRef(null);
    const activeRef = useRef(false);
    const posRef = useRef({ x: 0, y: 0 }); // stick এখন কোথায় (px)

    const getMax = () => baseRef.current.getBoundingClientRect().width / 2 - STICK / 2;

    const moveStick = (x, y, animate) => {
        posRef.current = { x, y };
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
        if (stickyY) {
            // উপর-নিচ যেখানে ছিল সেখানেই থাকবে, শুধু বাম-ডান মাঝে ফিরবে
            const y = posRef.current.y;
            moveStick(0, y, true);
            onMove?.(0, -y / getMax());
        } else {
            moveStick(0, 0, true);
            onMove?.(0, 0);
        }
    };

    // Mode বদলালে: sticky হলে একদম নিচে, না হলে মাঝে
    useEffect(() => {
        if (!baseRef.current) return;
        if (stickyY) {
            moveStick(0, getMax(), true);
            onMove?.(0, -1);
        } else {
            moveStick(0, 0, true);
            onMove?.(0, 0);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stickyY]);

    return (
        <div className="ctl-joy">
            <div
                ref={baseRef}
                className="ctl-joy-base"
                onPointerDown={(e) => {
                    e.preventDefault();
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

    // ref joma rakhtese jaate aager same command e jodi pathaite jaay sheita check kora ebong pathaite na dewa
    const leftDirs = useRef([]);
    const rightDirs = useRef([]);


    const [flightMode, setFlightMode] = useState("LOITER"); // শুরুতে Loiter

    const changeFlightMode = (m) => {
        if (m === flightMode) return;
        setFlightMode(m);
        //console.log(`✈️ Flight mode: ${m}`);
    };

    // Altitude বদলালে মান বসাও আর print করো
    const changeAltitude = (v) => {
        setAltitude(v);
        //console.log(`⬆️ Altitude: ${v.toFixed(1)} m`);
    };

    // Velocity বদলালে মান বসাও আর print করো
    const changeVelocity = (v) => {
        setVelocity(v);
        //console.log(`💨 Velocity: ${v.toFixed(1)} m/s`);
    };

    const sendArmLand = (cmd) => {
        for (let i = 1; i <= 3; i++) {
            console.log(`🛫 ${cmd} (${i}/3)`);
        }
    };

    // চারটা channel-এর সর্বশেষ PWM (ref-এ, তাই re-render হবে না)
    const rc = useRef({ roll: PWM_MID, pitch: PWM_MID, throttle: PWM_MID, yaw: PWM_MID });

    const printRc = (side, dirs) => {
        const { roll, pitch, throttle, yaw } = rc.current;
        console.log(
            `🕹️ ${side}: ${dirs.length ? dirs.join(" + ") : "stop"} | R:${roll} P:${pitch} T:${throttle} Y:${yaw}`
        );
    };

    // বাম joystick: x → roll, y → pitch (সামনে গেলে pitch কমে)
    const onLeftMove = (x, y) => {
        const roll = toPwm(x);
        const pitch = toPwm(y, true);
        if (roll === rc.current.roll && pitch === rc.current.pitch) return; // বদলায়নি, print না
        rc.current = { ...rc.current, roll, pitch };
        leftDirs.current = toDirs(x, y, LEFT_NAMES);
        
    };

    // ডান joystick: x → yaw, y → throttle
    const onRightMove = (x, y) => {
        const yaw = toPwm(x);
        // STABILIZE: নিচে 1100 থেকে উপরে 1900, সোজা হিসাব
        // অন্য mode: মাঝে 1500 = উচ্চতা ধরে রাখো
        const throttle = flightMode === "STABILIZE"
            ? Math.round(PWM_MID + y * (PWM_MAX - PWM_MID))
            : toPwm(y);
        if (yaw === rc.current.yaw && throttle === rc.current.throttle) return;
        rc.current = { ...rc.current, yaw, throttle };
        rightDirs.current = toDirs(x, y, RIGHT_NAMES);
        
    };

    // সেকেন্ডে ৫ বার পুরো packet print করো (পরে এটাই socket-এ যাবে)
    useEffect(() => {
        const timer = setInterval(() => {
            const { roll, pitch, throttle, yaw } = rc.current;
            const cmds = [...leftDirs.current, ...rightDirs.current];
            console.log(
                `📤 [${manual ? "MANUAL" : "AUTO"} | ${flightMode}] ` +
                `alt: ${altitude.toFixed(1)}m vel: ${velocity.toFixed(1)}m/s`
            );
            printRc("Left", leftDirs.current);
            printRc("Right", rightDirs.current);
        }, 100); // 100ms = সেকেন্ডে 10 বার

        return () => clearInterval(timer);

    }, [manual, flightMode, altitude, velocity]);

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

            {/* Flight mode: লাইনের উপর ৪টা গোল */}
            <div className="ctl-modes">
                <span className="ctl-modes-line" />
                {FLIGHT_MODES.map((m) => (
                    <button
                        key={m.key}
                        className={`ctl-mode-dot ${flightMode === m.key ? "is-active" : ""}`}
                        style={{ "--c": m.color }}
                        onClick={() => changeFlightMode(m.key)}
                        aria-label={m.label}
                    >
                        <span className="ctl-mode-name">{m.label}</span>
                    </button>
                ))}
            </div>

            {/* Joystick শুধু manual-এ */}
            {manual && (
                <>
                    <div className="ctl-corner is-left">
                        <Joystick label="Movement" onMove={onLeftMove} />
                    </div>
                    <div className="ctl-corner is-right">
                        <Joystick label="Yaw / Rotate" onMove={onRightMove} stickyY={flightMode === "STABILIZE"} />
                    </div>
                </>
            )}

            {/* নিচে মাঝে */}
            <div className="ctl-center">
                <VBar
                    label="Altitude"
                    unit="m"
                    min={0}
                    max={20}
                    step={0.1}
                    value={altitude}
                    onChange={changeAltitude}
                    color="#60a5fa"
                />
                <ArmSlider onArm={() => sendArmLand("ARM")} onLand={() => sendArmLand("LAND")} />
                <VBar
                    label="Velocity"
                    unit="m/s"
                    min={0}
                    max={10}
                    step={0.1}
                    value={velocity}
                    onChange={changeVelocity}
                    color="#fb923c"
                />
            </div>
        </div>
    );
}
