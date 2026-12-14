// AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowLeft, Moon, Sun, Satellite, Maximize, PanelLeft, PanelRight } from "lucide-react";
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
  const [panel, setPanel] = useState(null); // মোবাইলে: "left" | "right" | null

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
          <button className="dash-fs-btn" onClick={goFullscreen}>
            <Maximize size={22} /> Go to full screen
          </button>
          <small>Works best in landscape</small>
          <button className="dash-fs-skip" onClick={() => setFsDismissed(true)}>Not now</button>
        </div>
      )}
      {/* Top bar */}
      <header className="dash-top">
        <Link to="/admin_panel" className="dash-back">
          <ArrowLeft size={16} /> Panel
        </Link>
        <h1>Drone Control Dashboard</h1>
        <div className="dash-mobile-btns">
          <button
            className={`dash-icon-btn ${panel === "left" ? "is-active" : ""}`}
            onClick={() => setPanel(panel === "left" ? null : "left")}
            aria-label="Drones"
          >
            <PanelLeft size={16} />
          </button>
          <button
            className={`dash-icon-btn ${panel === "right" ? "is-active" : ""}`}
            onClick={() => setPanel(panel === "right" ? null : "right")}
            aria-label="Details"
          >
            <PanelRight size={16} />
          </button>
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
        <aside className={`dash-panel dash-left ${panel === "left" ? "is-open" : ""}`}>
          <p className="dash-panel-title">Drones</p>
          <DroneSelector
            drones={drones}
            isLoading={isGettingDrones}
            selectedIds={selectedIds}
            onChange={setSelectedIds}
            telemetry={telemetry}
          />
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

        <aside className={`dash-panel dash-right ${panel === "right" ? "is-open" : ""}`}>
          <p className="dash-panel-title">Details</p>
          <DroneDetailsPanel drones={selectedDrones} telemetry={telemetry} />
        </aside>
      </div>
    </div>
  );
}