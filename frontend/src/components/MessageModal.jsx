//MessageModal.jsx
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Send, UserCircle } from "lucide-react";
import "./MessageModal.css";
import { useSocketState } from "../store/useSocketStore";
import { useAuthState } from "../store/useAuthStore";
import { axiosInstance } from "../lib/axiosAPI";

// theme (optional): "owner" gives the popup the restaurant owner colors.
export default function MessageModal({ user, onClose, theme }) {
  const [text, setText] = useState("");
  const [sent, setSent] = useState([]);
  const [history, setHistory] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const { sendMessage, getMessage, messages } = useSocketState();
  const { authUser } = useAuthState();

  useEffect(() => {
    getMessage();
  }, [getMessage]);

  // Loads the saved chat with this user from the database when the popup opens.
  useEffect(() => {
    setIsLoadingHistory(true);
    axiosInstance
      .get(`/messages/${user._id}`)
      .then((res) => setHistory(res.data))
      .catch((error) => console.log("Error loading chat history in MessageModal", error))
      .finally(() => setIsLoadingHistory(false));
  }, [user._id]);

  const received = messages.filter((m) => m.from === user._id);

  // Old messages from the database + live received + just sent, sorted by time.
  // A message can be both in history and in the live list, so keep only one copy per _id.
  const seenIds = new Set();
  const chat = [
    ...history.map((m) => ({ ...m, mine: m.from === authUser?._id })),
    ...received.map((m) => ({ ...m, mine: false })),
    ...sent.map((m) => ({ ...m, mine: true })),
  ]
    .filter((m) => {
      if (!m._id) return true;
      if (seenIds.has(m._id)) return false;
      seenIds.add(m._id);
      return true;
    })
    .sort((a, b) => a.createdAt - b.createdAt);

  const formatTime = (t) =>
    new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });


  // Esc চাপলে বন্ধ, আর popup খোলা থাকলে পেছনের page scroll হবে না
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.length]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent((prev) => [...prev, { id: Date.now(), text: text.trim(), createdAt: Date.now() }]);
    sendMessage(user._id, text.trim());
    setText("");
  };

  return createPortal(
    <div className={`msg-overlay ${theme ? `msg-theme-${theme}` : ""}`} onMouseDown={onClose}>
      <div
        className="msg-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="msg-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="msg-header">
          <div className="msg-user">
            <div className="msg-avatar">
              {user.profilepic ? <img src={user.profilepic} alt="" /> : <UserCircle strokeWidth={1.2} />}
            </div>
            <div className="msg-user-text">
              <h2 id="msg-title">{user.fullname}</h2>
              <span>{user.email}</span>
            </div>
          </div>
          <button className="msg-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>

        <div className="msg-body">
          {/* Grey placeholder bubbles, only while the old messages are loading */}
          {isLoadingHistory && (
            <>
              <div className="msg-skel msg-skel-left" style={{ width: "55%" }} />
              <div className="msg-skel msg-skel-left" style={{ width: "38%" }} />
              <div className="msg-skel msg-skel-right" style={{ width: "48%" }} />
            </>
          )}

          {chat.map((m, i) => (
            <div key={m._id || m.id || i} className={`msg-item ${m.mine ? "msg-item-me" : "msg-item-them"}`}>
              <span className="msg-meta">
                {m.mine ? authUser?.fullname || "You" : user.fullname} · {formatTime(m.createdAt)}
              </span>
              <div className={`msg-bubble ${m.mine ? "msg-bubble-me" : "msg-bubble-them"}`}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form className="msg-input-row" onSubmit={handleSend}>
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000} // same limit as the database; longer messages would not be saved
            placeholder={`Message ${user.fullname}...`}
            aria-label="Type a message"
          />
          <button type="submit" className="msg-send" disabled={!text.trim()} aria-label="Send">
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}