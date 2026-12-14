// useDroneStore.js

import { create } from "zustand";
import { axiosInstance } from "../lib/axiosAPI.js";
import toast from "react-hot-toast";

export const useDroneState = create((set) => ({
  isAddingDrone: false,
  drones: [],
  isGettingDrones: false,
  isEditingDrone: false,
  telemetry: {},   // { droneId: { lat, lon, alt, speed, heading, battery, ts } }

  addDrone: async (droneData) => {
    set({ isAddingDrone: true });
    try {
      const res = await axiosInstance.post("/admin/add_drone", droneData);
      toast.success(res.data.message);
      set((s) => ({ drones: [res.data.drone, ...s.drones] }));
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add drone");
      return false;
    } finally {
      set({ isAddingDrone: false });
    }
  },

  getDrones: async () => {
    set({ isGettingDrones: true });
    try {
      const res = await axiosInstance.get("/drones");
      set({ drones: res.data });
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load drones");
    } finally {
      set({ isGettingDrones: false });
    }
  },

  editDrone: async (id, data) => {
    set({ isEditingDrone: true });
    try {
      const res = await axiosInstance.patch(`/admin/update_drone/${id}`, data);
      set((s) => ({ drones: s.drones.map((d) => (d._id === id ? res.data.drone : d)) }));
      toast.success(res.data.message);
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update drone");
      return false;
    } finally {
      set({ isEditingDrone: false });
    }
  },

  deleteDrone: async (id) => {
    try {
      const res = await axiosInstance.delete(`/admin/delete_drone/${id}`);
      set((s) => ({ drones: s.drones.filter((d) => d._id !== id) }));
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete drone");
    }
  },

  getDronePassword: async (id, adminPassword) => {
    try {
      const res = await axiosInstance.post(`/admin/drone_password/${id}`, { adminPassword });
      return res.data.password;
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load password");
      return null;
    }
  },

  setTelemetry: (t) => set((s) => ({ telemetry: { ...s.telemetry, [t.droneId]: t } })),

}));