import { create } from "zustand"
import { axiosInstance } from "../lib/axiosAPI.js"
import toast from "react-hot-toast"


export const useAuthState = create((set, get) => ({

    authUser: null,
    isCheckAuthUser: true,
    isSigningUp: false,
    isLoggingIn: false,
    isLoggingOut: false,

    checkAuth: async () =>{
        try{
            const res = await axiosInstance.get("/auth/check");
            set({authUser: res.data});
            if(get().isCheckAuthUser === false && get().authUser) return;
        }catch(error){
            set({authUser: null});
            console.log("Error in frontend/src/store/useAuthStore, checkAuth", error);
        }finally{
            set({isCheckAuthUser: false})
        }
    },

    signup: async(usersSignUpFormData) => {
        set({ isSigningUp: true })
        try{
            const res = await axiosInstance.post("/auth/signup", usersSignUpFormData);
            set({ authUser: res.data });
            toast.success(res.data.message);
        }catch (err) {
            console.log("Error in frontend/src/store/useAuthStore, signup", err.response.data.message)
            toast.error(err.response.data.message);
        } finally {
            set({ isSigningUp: false })
        }
    },

    login: async(usersLoginFromData) => {
        set({ isLoggingIn: true })
        try{
            const res = await axiosInstance.post("/auth/login", usersLoginFromData);
            set({ authUser: res.data });
            toast.success(res.data.message);
        }catch (err) {
            console.log("Error in frontend/src/store/useAuthStore, signup", err.response.data.message)
            toast.error(err.response.data.message);
        } finally {
            set({ isLoggingIn: false })
        }
    },

    logout: async () => {
        set({isLoggingOut: true})
        try {
            const res = await axiosInstance.post("/auth/logout");
            console.log(res);
            toast.success("Logged Out Successfully!");
            set({ authUser: null });
        } catch (err) {
            toast.error(err.response.data.message);
        }finally {
            set({ isLoggingOut: false })
        }
    },
    

}))