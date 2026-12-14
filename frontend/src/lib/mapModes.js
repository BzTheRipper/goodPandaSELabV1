import { Moon, Sun, Satellite } from "lucide-react";

const CARTO_KEY = import.meta.env.VITE_CARTO_KEY;

export const MAP_MODES = {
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

export const DEFAULT_CENTER = [23.799692, 90.449383];