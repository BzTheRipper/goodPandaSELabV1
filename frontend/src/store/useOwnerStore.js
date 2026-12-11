import { create } from "zustand";
import { axiosInstance } from "../lib/axiosAPI.js";
import toast from "react-hot-toast";

export const useOwnerState = create((set) => ({
  admins: [],
  isGettingAdmins: false,

  getAdmins: async () => {
    set({ isGettingAdmins: true });
    try {
      const res = await axiosInstance.get("/restaurant_owner/get_admins");
      set({ admins: res.data });
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load admins");
    } finally {
      set({ isGettingAdmins: false });
    }
  },
}));