import { create } from "zustand";
import { useAuthState } from "./useAuthStore.js";

export const useSocketState = create((set, get) => ({
  messages: [],   // all received messages are stored here

  sendMessage: (to, text) => {
    const socket = useAuthState.getState().socket;
    socket?.emit("send-message", { to, text });
    //console.log(`From Frontends src/store/useSocketStore.js\nTo:${to}......Message: ${text}`);
  },

  getMessage: () => {
    const socket = useAuthState.getState().socket;
    if (!socket) return;

    socket.off("new-message");            // remove the old listener if there is one, so messages aren't stored twice
    socket.on("new-message", ({ from, text, createdAt }) => {
      //console.log(`📩 From: ${from} | Message: ${text}`);
      set((state) => ({
        messages: [...state.messages, { from, text, createdAt }],
      }));
    });
  },
}));