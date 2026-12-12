// useDroneStore.js

import { create } from "zustand";
import { axiosInstance } from "../lib/axiosAPI.js";
import toast from "react-hot-toast";

export const useDroneState = create((set) => ({
  isAddingDrone: false,

  addDrone: async (droneData) => {
    set({ isAddingDrone: true });
    try {
      const res = await axiosInstance.post("/admin/add_drone", droneData);
      toast.success(res.data.message);
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add drone");
      return false;
    } finally {
      set({ isAddingDrone: false });
    }
  },
}));