// restaurant-owner/Menu.jsx
// The owner's menu, saved in the database: see dishes, search them, add, edit, delete,
// and switch a dish on/off ("available"). If the owner has no restaurant yet, it asks them to create one first.
import { useEffect, useState } from "react";
import { Clock, ImageOff, Pencil, Plus, Search, Store, Trash2, UtensilsCrossed, XCircle } from "lucide-react";
import OwnerPageHeader from "./OwnerPageHeader";
import { taka } from "./sampleData";
import { useMenuState } from "../../store/useMenuStore";

// ---------- Part 1: one dish card ----------
function DishCard({ dish, onToggle, onEdit, onDelete }) {
  const [imageBroken, setImageBroken] = useState(false);

  return (
    <article className={`op-card op-dish ${dish.isAvailable ? "" : "unavailable"}`}>
      <div className="op-dish-img">
        {dish.image && !imageBroken ? (
          <img src={dish.image} alt={dish.name} onError={() => setImageBroken(true)} />
        ) : (
          <ImageOff size={40} strokeWidth={1.3} aria-hidden="true" />
        )}
      </div>

      <div className="op-dish-body">
        <div className="op-dish-top">
          <h3>{dish.name}</h3>
          <span className="op-dish-price">{taka(dish.price)}</span>
        </div>
        <p>{dish.description || "No description yet."}</p>

        <div className="op-dish-foot">
          <label className="op-switch">
            <input type="checkbox" checked={dish.isAvailable} onChange={() => onToggle(dish)} />
            <span className="op-switch-track" aria-hidden="true" />
            {dish.isAvailable ? "Available" : "Sold out"}
          </label>

          <div className="op-dish-actions">
            <button type="button" className="op-icon-button" onClick={() => onEdit(dish)} aria-label={`Edit ${dish.name}`}>
              <Pencil size={16} />
            </button>
            <button type="button" className="op-icon-button danger" onClick={() => onDelete(dish)} aria-label={`Delete ${dish.name}`}>
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

// Grey placeholder card shown while the dishes load.
function SkeletonDish() {
  return (
    <div className="op-card op-dish" aria-hidden="true">
      <div className="op-dish-img op-skeleton" />
      <div className="op-dish-body">
        <div className="op-skeleton op-skeleton-line" />
        <div className="op-skeleton op-skeleton-line short" />
      </div>
    </div>
  );
}

// ---------- Part 2: the add / edit popup ----------
const emptyForm = { name: "", description: "", price: "", image: "", isAvailable: true };

function DishForm({ dish, isSaving, onSave, onClose }) {
  // If we got a dish, we are editing it. If not, we are adding a new one.
  const [form, setForm] = useState(
    dish
      ? { name: dish.name, description: dish.description, price: String(dish.price), image: dish.image, isAvailable: dish.isAvailable }
      : emptyForm
  );
  const [error, setError] = useState("");

  const update = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [field]: value });
  };

  // Checks the form here first, so simple mistakes get a message without asking the server.
  const handleSubmit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    const image = form.image.trim();
    if (!form.name.trim()) return setError("Please give the dish a name.");
    if (!Number.isFinite(price) || price < 1) return setError("Price must be at least 1 taka.");
    if (image && !/^https?:\/\/\S+$/.test(image)) return setError("The image link must start with http:// or https://");
    setError("");
    onSave({ name: form.name.trim(), description: form.description.trim(), price, image, isAvailable: form.isAvailable });
  };

  return (
    <div className="op-modal-backdrop" onClick={onClose}>
      <div className="op-modal" role="dialog" aria-modal="true" aria-labelledby="dish-form-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="dish-form-title">{dish ? "Edit dish" : "Add a dish"}</h2>
        <p>{dish ? "Change the details and save." : "Customers will see this dish on your menu."}</p>

        <form className="op-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input value={form.name} onChange={update("name")} maxLength={100} autoFocus />
          </label>
          <label>
            Description
            <textarea value={form.description} onChange={update("description")} maxLength={500} />
          </label>
          <label>
            Price (taka)
            <input type="number" min="1" max="100000" step="1" value={form.price} onChange={update("price")} />
          </label>
          <label>
            Image link (optional)
            <input value={form.image} onChange={update("image")} placeholder="https://..." maxLength={1000} />
          </label>
          <label className="op-switch">
            <input type="checkbox" checked={form.isAvailable} onChange={update("isAvailable")} />
            <span className="op-switch-track" aria-hidden="true" />
            Available to order
          </label>

          {error && <p className="op-form-error">{error}</p>}

          <div className="op-modal-actions">
            <button type="button" className="button button-small button-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="button button-small button-primary" disabled={isSaving}>
              {isSaving ? "Saving..." : dish ? "Save changes" : "Add dish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---------- Part 3: the "are you sure?" delete popup ----------
function DeleteConfirm({ dish, onConfirm, onClose }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    await onConfirm();
    setIsDeleting(false);
  };

  return (
    <div className="op-modal-backdrop" onClick={onClose}>
      <div className="op-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="delete-title">Are you sure you want to delete this item?</h2>
        <p><strong>{dish.name}</strong> will be removed from your menu. You can't undo this.</p>
        <div className="op-modal-actions">
          <button type="button" className="button button-small button-outline" onClick={onClose}>Keep it</button>
          <button type="button" className="button button-small button-danger" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Part 4: "create your restaurant" form (only for owners who have none yet) ----------
function CreateRestaurant() {
  const { createRestaurant, isSaving } = useMenuState();
  const [form, setForm] = useState({ name: "", address: "", phone: "", description: "" });

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    createRestaurant({
      name: form.name.trim(),
      address: form.address.trim(),
      phone: form.phone.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <section className="op-card op-setup" aria-labelledby="setup-title">
      <Store size={36} strokeWidth={1.5} aria-hidden="true" />
      <h2 id="setup-title">First, tell us about your restaurant</h2>
      <p>You need a restaurant before you can add dishes. An admin will check it before customers can see it.</p>

      <form className="op-form" onSubmit={handleSubmit}>
        <label>
          Restaurant name
          <input value={form.name} onChange={update("name")} maxLength={100} required />
        </label>
        <label>
          Address
          <input value={form.address} onChange={update("address")} maxLength={200} required />
        </label>
        <label>
          Phone number
          <span className="phone-field">
            <span className="phone-prefix" aria-hidden="true">+880</span>
            <input
              type="tel"
              value={form.phone}
              onChange={update("phone")}
              placeholder="1712345678"
              pattern="(?:\+?880|0)?1[0-9]{9}"
              title="Enter a valid Bangladeshi mobile number"
              maxLength={14}
              required
            />
          </span>
        </label>
        <label>
          Description (optional)
          <textarea value={form.description} onChange={update("description")} maxLength={500} />
        </label>
        <div className="op-modal-actions">
          <button type="submit" className="button button-small button-primary" disabled={isSaving}>
            {isSaving ? "Creating..." : "Create restaurant"}
          </button>
        </div>
      </form>
    </section>
  );
}

// A line under the header that says if the restaurant is waiting for approval or was rejected.
function RestaurantStatus({ restaurant }) {
  if (restaurant.status === "pending") {
    return (
      <p className="op-status-note pending">
        <Clock size={16} /> {restaurant.name} is waiting for admin approval. You can add dishes now; customers will see them after approval.
      </p>
    );
  }
  if (restaurant.status === "rejected") {
    return (
      <p className="op-status-note rejected">
        <XCircle size={16} /> {restaurant.name} was not approved, so customers can't see your menu. Contact an admin to find out why.
      </p>
    );
  }
  return null;
}

// ---------- Part 5: the page itself ----------
const filters = [
  { id: "all", label: "All" },
  { id: "available", label: "Available" },
  { id: "soldout", label: "Sold out" },
];

export default function Menu() {
  const { restaurant, hasRestaurant, dishes, isLoadingMenu, isSaving, loadMenu, addDish, updateDish, deleteDish } = useMenuState();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null); // null = popup closed, "new" = adding, a dish = editing it
  const [deleting, setDeleting] = useState(null); // the dish waiting for "are you sure?"

  // Load the restaurant and its dishes from the database when the page opens.
  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  // Which dishes to show, after the search box and the filter tabs.
  const shown = dishes.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesFilter =
      filter === "all" || (filter === "available" ? dish.isAvailable : !dish.isAvailable);
    return matchesSearch && matchesFilter;
  });

  const countFor = (id) =>
    id === "all" ? dishes.length : dishes.filter((d) => (id === "available" ? d.isAvailable : !d.isAvailable)).length;

  const toggleAvailable = (dish) => updateDish(dish._id, { isAvailable: !dish.isAvailable });

  // The popup closes only if saving worked; on an error it stays open so nothing typed is lost.
  const saveDish = async (data) => {
    const ok = editing === "new" ? await addDish(data) : await updateDish(editing._id, data);
    if (ok) setEditing(null);
  };

  const confirmDelete = async () => {
    const ok = await deleteDish(deleting._id);
    if (ok) setDeleting(null);
  };

  const isLoading = isLoadingMenu || hasRestaurant === null;

  return (
    <div className="op-page">
      <div className="op-container">
        <OwnerPageHeader
          eyebrow="Catalog"
          title="Your menu"
          description={restaurant ? `Dishes at ${restaurant.name}. Add dishes, change prices, and mark what's sold out.` : "Add dishes, change prices, and mark what's sold out."}
          isSample={false}
        >
          {hasRestaurant && (
            <button type="button" className="button button-small button-primary" onClick={() => setEditing("new")}>
              <Plus size={18} /> Add dish
            </button>
          )}
        </OwnerPageHeader>

        {isLoading ? (
          <div className="op-dish-grid">
            {Array.from({ length: 3 }).map((_, i) => <SkeletonDish key={i} />)}
          </div>
        ) : !hasRestaurant ? (
          <CreateRestaurant />
        ) : (
          <>
            <RestaurantStatus restaurant={restaurant} />

            <div className="op-toolbar">
              <label className="op-search">
                <Search size={18} aria-hidden="true" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search dishes..." aria-label="Search dishes" />
              </label>
              <div className="op-tabs" role="group" aria-label="Filter dishes">
                {filters.map(({ id, label }) => (
                  <button key={id} type="button" className={`op-tab ${filter === id ? "active" : ""}`} onClick={() => setFilter(id)} aria-pressed={filter === id}>
                    {label}<small>{countFor(id)}</small>
                  </button>
                ))}
              </div>
            </div>

            {shown.length === 0 ? (
              <div className="op-empty">
                <UtensilsCrossed size={48} strokeWidth={1.2} />
                <h2>{dishes.length === 0 ? "No dishes yet" : "No dishes match"}</h2>
                <p>{dishes.length === 0 ? "Add your first dish to start your menu." : "Try another search or filter."}</p>
              </div>
            ) : (
              <div className="op-dish-grid">
                {shown.map((dish) => (
                  <DishCard key={dish._id} dish={dish} onToggle={toggleAvailable} onEdit={setEditing} onDelete={setDeleting} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {editing && (
        <DishForm dish={editing === "new" ? null : editing} isSaving={isSaving} onSave={saveDish} onClose={() => setEditing(null)} />
      )}
      {deleting && <DeleteConfirm dish={deleting} onConfirm={confirmDelete} onClose={() => setDeleting(null)} />}
    </div>
  );
}
