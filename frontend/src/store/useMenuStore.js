// useMenuStore.js
// The owner's restaurant and menu, and the functions that talk to the menu API.
import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axiosAPI.js";

// The server's error message, or a simple one if the server could not be reached.
const errorMessage = (err, fallback) => err.response?.data?.message || fallback;

export const useMenuState = create((set) => ({
  restaurant: null,     // the owner's restaurant; null while loading or if they have none
  hasRestaurant: null,  // null = not checked yet, false = no restaurant yet, true = has one
  dishes: [],
  isLoadingMenu: false,
  isSaving: false,      // true while adding, editing or creating the restaurant

  // ---------- Part 1: load the restaurant and its dishes ----------
  loadMenu: async () => {
    set({ isLoadingMenu: true });
    try {
      const restaurantRes = await axiosInstance.get("/restaurants/mine");
      const menuRes = await axiosInstance.get("/menu/mine");
      set({ restaurant: restaurantRes.data, hasRestaurant: true, dishes: menuRes.data });
    } catch (err) {
      if (err.response?.status === 404) {
        // 404 here means "You have not created a restaurant yet": the page shows the create form.
        set({ restaurant: null, hasRestaurant: false, dishes: [] });
      } else {
        toast.error(errorMessage(err, "Could not load your menu."));
      }
    } finally {
      set({ isLoadingMenu: false });
    }
  },

  // ---------- Part 2: create the restaurant (only needed once) ----------
  createRestaurant: async (details) => {
    set({ isSaving: true });
    try {
      const res = await axiosInstance.post("/restaurants", details);
      set({ restaurant: res.data.restaurant, hasRestaurant: true, dishes: [] });
      toast.success(res.data.message);
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not create your restaurant."));
      return false;
    } finally {
      set({ isSaving: false });
    }
  },

  // ---------- Part 3: add, edit, delete dishes ----------
  addDish: async (dish) => {
    set({ isSaving: true });
    try {
      const res = await axiosInstance.post("/menu", dish);
      set((state) => ({ dishes: [res.data, ...state.dishes] })); // newest first
      toast.success(`${res.data.name} added to your menu.`);
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not add the dish."));
      return false;
    } finally {
      set({ isSaving: false });
    }
  },

  // changes = only what changed, e.g. { isAvailable: false } or { name, price }
  updateDish: async (id, changes) => {
    set({ isSaving: true });
    try {
      const res = await axiosInstance.patch(`/menu/${id}`, changes);
      set((state) => ({ dishes: state.dishes.map((d) => (d._id === id ? res.data : d)) }));
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not save the dish."));
      return false;
    } finally {
      set({ isSaving: false });
    }
  },

  deleteDish: async (id) => {
    try {
      const res = await axiosInstance.delete(`/menu/${id}`);
      set((state) => ({ dishes: state.dishes.filter((d) => d._id !== id) }));
      toast.success(res.data.message);
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not delete the dish."));
      return false;
    }
  },
}));
