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
    // Keep _id too: the chat popup uses it to avoid showing a message twice
    // (once from the saved history and once from this live list).
    socket.on("new-message", ({ _id, from, text, createdAt }) => {
      //console.log(`📩 From: ${from} | Message: ${text}`);
      set((state) => ({
        messages: [...state.messages, { _id, from, text, createdAt }],
      }));
    });
  },
}));