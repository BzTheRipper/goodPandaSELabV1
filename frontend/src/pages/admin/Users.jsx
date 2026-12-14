// admin/Users.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, CalendarDays, UserCircle, Store } from "lucide-react";
import { useAdminState } from "../../store/useAdminStore";
import "./Users.css";
import MessageModal from "../../components/MessageModal";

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

export default function Users() {
    const { owners, getOwners, isGettingOwners } = useAdminState();
    const [selectedOwner, setSelectedOwner] = useState(null);

    useEffect(() => {
        getOwners();
    }, [getOwners]);

    //console.log(selectedOwner);

    return (
        <div className="owners-page admin-theme">
            <div className="owners-container">
                <Link to="/admin_panel" className="owners-back">
                    <ArrowLeft size={16} /> Back to panel
                </Link>

                <header className="owners-header">
                    <div>
                        <span className="owners-eyebrow">User management</span>
                        <h1>Restaurant owners</h1>
                        <p>Everyone who runs a restaurant on GoodPanda.</p>
                    </div>
                    {!isGettingOwners && (
                        <div className="owners-count">
                            <Store size={18} />
                            <span>{owners.length}</span>
                            <small>owners</small>
                        </div>
                    )}
                </header>

                {!isGettingOwners && owners.length === 0 ? (
                    <div className="owners-empty">
                        <UserCircle size={56} strokeWidth={1} />
                        <h2>No restaurant owners yet</h2>
                        <p>When someone signs up as a restaurant owner, they will show up here.</p>
                    </div>
                ) : (
                    <div className="owners-table">
                        <div className="owner-row owner-row-head" aria-hidden="true">
                            <span>Owner</span>
                            <span>Email</span>
                            <span>Phone</span>
                            <span>Joined</span>
                        </div>

                        <ul className="owners-list">
                            {isGettingOwners
                                ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
                                : owners.map((owner) => (
                                    <li
                                        key={owner._id}
                                        className="owner-row owner-row-clickable"
                                        onClick={() => setSelectedOwner(owner)}
                                        onKeyDown={(e) => e.key === "Enter" && setSelectedOwner(owner)}
                                        tabIndex={0}
                                        role="button"
                                    >
                                        <div className="owner-person">
                                            <Avatar src={owner.profilepic} name={owner.fullname} />
                                            <div className="owner-cell">
                                                <strong title={owner.fullname}>{owner.fullname}</strong>
                                                <span className="owner-badge">Restaurant owner</span>
                                            </div>
                                        </div>

                                        <a href={`mailto:${owner.email}`} className="owner-cell owner-link" title={owner.email} onClick={(e) => e.stopPropagation()}>
                                            <Mail size={15} /> <span>{owner.email || "—"}</span>
                                        </a>

                                        <a href={`tel:${owner.phone}`} className="owner-cell owner-link" title={owner.phone} onClick={(e) => e.stopPropagation()}>
                                            <Phone size={15} /> <span>{owner.phone || "—"}</span>
                                        </a>

                                        <div className="owner-cell owner-muted">
                                            <CalendarDays size={15} /> <span>{formatDate(owner.createdAt)}</span>
                                        </div>
                                    </li>
                                ))}
                        </ul>
                    </div>
                )}
            </div>
            {selectedOwner && (
  <MessageModal user={selectedOwner} onClose={() => setSelectedOwner(null)} theme="admin" />
)}
        </div>
    );
}