// AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowLeft, Maximize, ChevronLeft, ChevronRight } from "lucide-react";
import "./AdminDashboard.css";
import { useDroneState } from "../../store/useDroneStore";
import DroneSelector from "../../components/DroneSelector";
import DroneDetailsPanel from "../../components/DroneDetailsPanel";
import ControlOverlay from "../../components/ControlOverlay";
import { useAuthState } from "../../store/useAuthStore";
import { MAP_MODES, DEFAULT_CENTER } from "../../lib/mapModes";



// মোবাইল কিনা, আর এই browser full screen পারে কিনা
const IS_MOBILE =
  /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  window.matchMedia("(pointer: coarse)").matches;
const CAN_FULLSCREEN = Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const isFullscreenNow = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);
// সরু screen (সোজা ফোন): দুই panel একসাথে ধরে না
const NARROW = window.matchMedia("(max-width: 600px)");

const CARTO_KEY = import.meta.env.VITE_CARTO_KEY;


export default function AdminDashboard() {
  const [mapMode, setMapMode] = useState("dark");
  const mode = MAP_MODES[mapMode];
  const { drones, getDrones, isGettingDrones, telemetry, setTelemetry } = useDroneState();
  const socket = useAuthState((s) => s.socket);
  // Drones page থেকে এলে ?drone=<id> দেখে ওই drone আগে থেকেই select করো
  const [searchParams] = useSearchParams();
  const [selectedIds, setSelectedIds] = useState(() => {
    const id = searchParams.get("drone");
    return id ? [id] : [];
  });

  const [isFullscreen, setIsFullscreen] = useState(isFullscreenNow());
  const [fsDismissed, setFsDismissed] = useState(false);
  const [leftOpen, setLeftOpen] = useState(!NARROW.matches);
  const [rightOpen, setRightOpen] = useState(!NARROW.matches);

  // ফোন সোজা করলে দুই panel বন্ধ, যাতে map দেখা যায়
  useEffect(() => {
    const onNarrow = (e) => {
      if (!e.matches) return;
      setLeftOpen(false);
      setRightOpen(false);
    };
    NARROW.addEventListener("change", onNarrow);
    return () => NARROW.removeEventListener("change", onNarrow);
  }, []);

  // সরু screen-এ একটা panel খুললে অন্যটা বন্ধ হবে
  const toggleLeft = () => {
    if (!leftOpen && NARROW.matches) setRightOpen(false);
    setLeftOpen(!leftOpen);
  };
  const toggleRight = () => {
    if (!rightOpen && NARROW.matches) setLeftOpen(false);
    setRightOpen(!rightOpen);
  };

  // Full screen ঢুকলে বা বেরোলে টের পাও
  useEffect(() => {
    const onChange = () => {
      const fs = isFullscreenNow();
      setIsFullscreen(fs);
      if (!fs) setFsDismissed(false); // বেরিয়ে গেলে বাটন আবার আসবে
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);

      // Dashboard ছাড়লে (Panel বাটন বা browser-এর back) full screen আর landscape বন্ধ
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (isFullscreenNow() && exit) Promise.resolve(exit.call(document)).catch(() => {});
      try { screen.orientation?.unlock?.(); } catch { /* কিছু browser পারে না */ }
    };
  }, []);

  const goFullscreen = async () => {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: "hide" });
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      await screen.orientation?.lock?.("landscape");
    } catch (e) {
      console.log("Full screen not available:", e.message);
    }
  };

  const showFsPrompt = IS_MOBILE && CAN_FULLSCREEN && !isFullscreen && !fsDismissed;

  useEffect(() => {
    getDrones();
  }, [getDrones]);

  // Drone-এর live data শোনো, page ছাড়লে থামাও
  useEffect(() => {
    if (!socket) return;
    const handleTelemetry = (data) => {
      console.log("📡 Telemetry:", data);
      setTelemetry(data);
    };

    socket.on("drone-telemetry", handleTelemetry);
    return () => socket.off("drone-telemetry", handleTelemetry);
  }, [socket, setTelemetry]);

  const selectedDrones = drones.filter((d) => selectedIds.includes(d._id));

  return (
    <div className="dash">
      {showFsPrompt && (
        <div className="dash-fs">
          <div className="dash-fs-card">
            <button className="dash-fs-btn" onClick={goFullscreen}>
              <Maximize size={16} /> Go to full screen
            </button>
            <small>Works best in landscape</small>
            <button className="dash-fs-skip" onClick={() => setFsDismissed(true)}>Not now</button>
          </div>
        </div>
      )}
      {/* Top bar */}
      <header className="dash-top">
        <Link to="/admin_panel" className="dash-back">
          <ArrowLeft size={16} /> Panel
        </Link>
        <h1>Drone Control Dashboard</h1>
        <div className="dash-mobile-btns">

          {IS_MOBILE && CAN_FULLSCREEN && !isFullscreen && (
            <button className="dash-icon-btn" onClick={goFullscreen} aria-label="Full screen">
              <Maximize size={16} />
            </button>
          )}
        </div>

        <div className="dash-modes">
          {Object.entries(MAP_MODES).map(([key, m]) => {
            const Icon = m.icon;
            return (
              <button
                key={key}
                className={`dash-mode ${mapMode === key ? "is-active" : ""}`}
                onClick={() => setMapMode(key)}
              >
                <Icon size={14} /> <span className="dash-mode-text">{m.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* তিন ভাগ: বাম | map | ডান */}
      <div className="dash-body">
        <aside className={`dash-panel dash-left ${leftOpen ? "" : "is-closed"}`}>
          <button className="dash-handle" onClick={toggleLeft} aria-label="Toggle drones">
            {leftOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
          <div className="dash-panel-inner">
            <p className="dash-panel-title">Drones</p>
            <DroneSelector
              drones={drones}
              isLoading={isGettingDrones}
              selectedIds={selectedIds}
              onChange={setSelectedIds}
              telemetry={telemetry}
            />
          </div>
        </aside>

        <main className="dash-map">

          <MapContainer center={DEFAULT_CENTER} zoom={18} maxZoom={20} zoomControl={false} style={{ height: "100%", width: "100%" }}>
            <TileLayer
              key={mapMode}
              url={mode.url}
              attribution={mode.attribution}
              maxZoom={20}
              maxNativeZoom={mode.nativeZoom}
            />
          </MapContainer>

          <ControlOverlay />
        </main>

        <aside className={`dash-panel dash-right ${rightOpen ? "" : "is-closed"}`}>
          <button className="dash-handle" onClick={toggleRight} aria-label="Toggle details">
            {rightOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <div className="dash-panel-inner">
            <p className="dash-panel-title">Details</p>
            <DroneDetailsPanel drones={selectedDrones} telemetry={telemetry} />
          </div>
        </aside>
      </div>
    </div>
  );
}