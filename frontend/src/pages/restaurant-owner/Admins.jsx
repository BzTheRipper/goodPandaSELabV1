// restaurant-owner/Admins.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, CalendarDays, UserCircle, ShieldCheck } from "lucide-react";
import { useOwnerState } from "../../store/useOwnerStore";
import MessageModal from "../../components/MessageModal";
import "../admin/Users.css";
import "./OwnerPages.css";

function Avatar({ src, name }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className="owner-avatar">
      {src && !broken ? (
        <img src={src} alt={name} onError={() => setBroken(true)} />
      ) : (
        <UserCircle strokeWidth={1.2} aria-label={name} />
      )}
    </div>
  );
}

function SkeletonRow() {
  return (
    <li className="owner-row" aria-hidden="true">
      <div className="owner-person">
        <div className="skeleton skeleton-avatar" />
        <div className="skeleton skeleton-line" />
      </div>
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
      <div className="skeleton skeleton-line short" />
    </li>
  );
}

const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

export default function Admins() {
  const { admins, getAdmins, isGettingAdmins } = useOwnerState();
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  useEffect(() => {
    getAdmins();
  }, [getAdmins]);

  return (
    <div className="owners-page owner-theme">
      <div className="owners-container">
        <Link to="/restaurant_owner_panel" className="owners-back">
          <ArrowLeft size={16} /> Back to panel
        </Link>

        <header className="owners-header">
          <div>
            <span className="owners-eyebrow">Support</span>
            <h1>Contact admins</h1>
            <p>Pick an admin to send them a message.</p>
          </div>
          {!isGettingAdmins && (
            <div className="owners-count">
              <ShieldCheck size={18} />
              <span>{admins.length}</span>
              <small>admins</small>
            </div>
          )}
        </header>

        {!isGettingAdmins && admins.length === 0 ? (
          <div className="owners-empty">
            <UserCircle size={56} strokeWidth={1} />
            <h2>No admins found</h2>
            <p>There are no admin accounts to contact right now.</p>
          </div>
        ) : (
          <div className="owners-table">
            <div className="owner-row owner-row-head" aria-hidden="true">
              <span>Admin</span>
              <span>Email</span>
              <span>Phone</span>
              <span>Joined</span>
            </div>

            <ul className="owners-list">
              {isGettingAdmins
                ? Array.from({ length: 3 }).map((_, i) => <SkeletonRow key={i} />)
                : admins.map((admin) => (
                    <li
                      key={admin._id}
                      className="owner-row owner-row-clickable"
                      onClick={() => setSelectedAdmin(admin)}
                      onKeyDown={(e) => e.key === "Enter" && setSelectedAdmin(admin)}
                      tabIndex={0}
                      role="button"
                    >
                      <div className="owner-person">
                        <Avatar src={admin.profilepic} name={admin.fullname} />
                        <div className="owner-cell">
                          <strong title={admin.fullname}>{admin.fullname}</strong>
                          <span className="owner-badge">Admin</span>
                        </div>
                      </div>

                      <a href={`mailto:${admin.email}`} className="owner-cell owner-link" title={admin.email} onClick={(e) => e.stopPropagation()}>
                        <Mail size={15} /> <span>{admin.email || "—"}</span>
                      </a>

                      <a href={`tel:${admin.phone}`} className="owner-cell owner-link" title={admin.phone} onClick={(e) => e.stopPropagation()}>
                        <Phone size={15} /> <span>{admin.phone || "—"}</span>
                      </a>

                      <div className="owner-cell owner-muted">
                        <CalendarDays size={15} /> <span>{formatDate(admin.createdAt)}</span>
                      </div>
                    </li>
                  ))}
            </ul>
          </div>
        )}
      </div>

      {selectedAdmin && (
        <MessageModal chatId={selectedAdmin._id} user={selectedAdmin} onClose={() => setSelectedAdmin(null)} theme="owner" />
      )}
    </div>
  );
}