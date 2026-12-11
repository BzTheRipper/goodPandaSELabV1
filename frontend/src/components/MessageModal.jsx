//MessageModal.jsx
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Send, UserCircle } from "lucide-react";
import "./MessageModal.css";
import { useSocketState } from "../store/useSocketStore";
import { useAuthState } from "../store/useAuthStore";

export default function MessageModal({ user, onClose }) {
  const [text, setText] = useState("");
  const [sent, setSent] = useState([]);
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const { sendMessage, getMessage, messages } = useSocketState();

  useEffect(() => {
    getMessage();
  }, [getMessage]);

  const received = messages.filter((m) => m.from === user._id);
  const { authUser } = useAuthState();

  // দুই list মিশিয়ে সময় অনুযায়ী সাজানো
  const chat = [
    ...received.map((m) => ({ ...m, mine: false })),
    ...sent.map((m) => ({ ...m, mine: true })),
  ].sort((a, b) => a.createdAt - b.createdAt);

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
    <div className="msg-overlay" onMouseDown={onClose}>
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
          {/* Skeleton: পরে আসল message এলে এখানে বসবে */}
          <div className="msg-skel msg-skel-left" style={{ width: "55%" }} />
          <div className="msg-skel msg-skel-left" style={{ width: "38%" }} />
          <div className="msg-skel msg-skel-right" style={{ width: "48%" }} />
          <div className="msg-skel msg-skel-left" style={{ width: "62%" }} />
          <div className="msg-skel msg-skel-right" style={{ width: "30%" }} />

          {chat.map((m, i) => (
            <div key={i} className={`msg-item ${m.mine ? "msg-item-me" : "msg-item-them"}`}>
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