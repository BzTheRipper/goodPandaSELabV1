// Drone-এর live data থেকে অবস্থা: online | idle | offline
export const OFFLINE_AFTER = 5000;

export function getDroneStatus(t, now = Date.now()) {
  if (!t || now - t.ts >= OFFLINE_AFTER) return "offline";
  if (t.currentStatus === "online") return "online";
  if (t.currentStatus === "idle") return "idle";
  return "offline";
}

export const STATUS_LABEL = { online: "Online", idle: "Idle", offline: "Offline" };