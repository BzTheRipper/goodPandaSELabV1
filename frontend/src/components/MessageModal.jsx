import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Send, UserCircle } from "lucide-react";
import "./MessageModal.css";

export default function MessageModal({ user, onClose }) {
  const [text, setText] = useState("");
  const [sent, setSent] = useState([]);
  const inputRef = useRef(null);
  const endRef = useRef(null);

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
  }, [sent]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent((prev) => [...prev, { id: Date.now(), text: text.trim() }]);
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

          {sent.map((m) => (
            <div key={m.id} className="msg-bubble msg-bubble-me">{m.text}</div>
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