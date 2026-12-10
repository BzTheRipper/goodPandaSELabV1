import { create } from "zustand";
import { axiosInstance } from "../lib/axiosAPI.js";
import toast from "react-hot-toast";

export const useAdminState = create((set) => ({
    owners: [],
    isGettingOwners: false,

    getOwners: async () => {
        set({ isGettingOwners: true });
        try {
            const res = await axiosInstance.get("/admin/get_restaurant_owners");
            console.log("Restaurant owners:", res.data);
            set({ owners: res.data });
        } catch (err) {
            toast.error(err.response?.data?.message || "Could not load owners");
        } finally {
            set({ isGettingOwners: false });   // success বা error, দুই ক্ষেত্রেই loading বন্ধ
        }
    },
}));