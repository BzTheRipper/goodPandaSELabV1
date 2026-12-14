// useAuthStore.js
import { create } from "zustand"
import { axiosInstance } from "../lib/axiosAPI.js"
import toast from "react-hot-toast"
import { io } from "socket.io-client";
import { useSocketState } from "./useSocketStore.js";

// The server's error message, or a simple one if the server could not be reached
// (then there is no err.response, and reading err.response.data would crash).
const errorMessage = (err, fallback) => err.response?.data?.message || fallback;

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5000" : "/";

export const useAuthState = create((set, get) => ({

    authUser: null,
    isCheckAuthUser: true,
    isSigningUp: false,
    isLoggingIn: false,
    isLoggingOut: false,
    userRole: null,
    socket: null,
    onlineUsers: [],

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/check");
            set({ authUser: res.data });
            if (get().isCheckAuthUser === false && get().authUser) return;
            get().connectSocket();
        } catch (error) {
            set({ authUser: null });
            console.log("Error in frontend/src/store/useAuthStore, checkAuth", error);
        } finally {
            set({ isCheckAuthUser: false })
        }
    },

    signup: async (usersSignUpFormData) => {
        set({ isSigningUp: true })
        try {
            const res = await axiosInstance.post("/auth/signup", usersSignUpFormData);
            set({ authUser: res.data });
            get().connectSocket();
            toast.success(res.data.message);
        } catch (err) {
            console.log("Error in frontend/src/store/useAuthStore, signup", err)
            toast.error(errorMessage(err, "Could not sign up. Please try again."));
        } finally {
            set({ isSigningUp: false })
        }
    },

    login: async (usersLoginFromData) => {
        set({ isLoggingIn: true })
        try {
            const res = await axiosInstance.post("/auth/login", usersLoginFromData);
            set({ authUser: res.data });
            get().connectSocket();
            toast.success(res.data.message);
        } catch (err) {
            console.log("Error in frontend/src/store/useAuthStore, login", err)
            toast.error(errorMessage(err, "Could not log in. Please try again."));
        } finally {
            set({ isLoggingIn: false })
        }
    },

    logout: async () => {
        set({ isLoggingOut: true })
        try {
            const res = await axiosInstance.post("/auth/logout");
            toast.success("Logged Out Successfully!");
        } catch (err) {
            toast.error(errorMessage(err, "Could not log out. Please try again."));
        } finally {
            get().disconnectSocket();
            set({ authUser: null, isLoggingOut: false })
        }
    },

    connectSocket: () => {
        const { authUser, socket } = get();
        if (!authUser || socket) return;

        const newSocket = io(BASE_URL, {
            query: { userId: authUser._id, role: authUser.usertype },
            transports: ['websocket'],
            reconnection: true,
        });

        newSocket.on("connect", () => console.log("✅ Socket Connected"));

        newSocket.on("getOnlineUsers", (userIds) => {
            set({ onlineUsers: userIds });
            console.log(get().onlineUsers);
        });

        set({ socket: newSocket });
    },

    disconnectSocket: () => {
        get().socket?.disconnect();
        set({ socket: null, onlineUsers: [] });
        // Forget the chat messages received in this session, so the next person
        // who logs in on this browser can't see them.
        useSocketState.setState({ messages: [] });

    },


}))