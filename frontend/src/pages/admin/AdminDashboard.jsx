// AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowLeft, Moon, Sun, Satellite } from "lucide-react";
import "./AdminDashboard.css";
import { useDroneState } from "../../store/useDroneStore";
import DroneSelector from "../../components/DroneSelector";
import DroneDetailsPanel from "../../components/DroneDetailsPanel";
import ControlOverlay from "../../components/ControlOverlay";
import { useAuthState } from "../../store/useAuthStore";


const CARTO_KEY = import.meta.env.VITE_CARTO_KEY;

// তিনটা map mode
const MAP_MODES = {
  dark: {
    label: "Dark",
    icon: Moon,
    url: `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`,
    attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
    nativeZoom: 20,
  },
  light: {
    label: "Light",
    icon: Sun,
    url: `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`,
    attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
    nativeZoom: 20,
  },
  satellite: {
    label: "Satellite",
    icon: Satellite,
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri",
    nativeZoom: 19,
  },
};

const DHAKA = [23.799692, 90.449383];

export default function AdminDashboard() {
  const [mapMode, setMapMode] = useState("dark");
  const mode = MAP_MODES[mapMode];
  const { drones, getDrones, isGettingDrones, telemetry, setTelemetry } = useDroneState();
  const socket = useAuthState((s) => s.socket);
  const [selectedIds, setSelectedIds] = useState([]);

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
      {/* Top bar */}
      <header className="dash-top">
        <Link to="/admin_panel" className="dash-back">
          <ArrowLeft size={16} /> Panel
        </Link>
        <h1>Drone Control Dashboard</h1>

        <div className="dash-modes">
          {Object.entries(MAP_MODES).map(([key, m]) => {
            const Icon = m.icon;
            return (
              <button
                key={key}
                className={`dash-mode ${mapMode === key ? "is-active" : ""}`}
                onClick={() => setMapMode(key)}
              >
                <Icon size={14} /> {m.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* তিন ভাগ: বাম | map | ডান */}
      <div className="dash-body">
        <aside className="dash-panel dash-left">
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
          <MapContainer center={DHAKA} zoom={18} maxZoom={20} zoomControl={false} style={{ height: "100%", width: "100%" }}>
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

        <aside className="dash-panel dash-right">
          <p className="dash-panel-title">Details</p>
          <DroneDetailsPanel drones={selectedDrones} telemetry={telemetry} />
        </aside>
      </div>
    </div>
  );
}