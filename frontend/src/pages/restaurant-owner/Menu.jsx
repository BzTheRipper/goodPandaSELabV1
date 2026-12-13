// restaurant-owner/Menu.jsx
// The owner's menu: see dishes, search them, add, edit, delete,
// and switch a dish on/off ("available"). Uses sample data for now.
import { useState } from "react";
import { ImageOff, Pencil, Plus, Search, Trash2, UtensilsCrossed } from "lucide-react";
import OwnerPageHeader from "./OwnerPageHeader";
import { sampleDishes, taka } from "./sampleData";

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
            <input type="checkbox" checked={dish.isAvailable} onChange={() => onToggle(dish._id)} />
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

// ---------- Part 2: the add / edit popup ----------
const emptyForm = { name: "", description: "", price: "", image: "", isAvailable: true };

function DishForm({ dish, onSave, onClose }) {
  // If we got a dish, we are editing it. If not, we are adding a new one.
  const [form, setForm] = useState(dish ? { ...dish, price: String(dish.price) } : emptyForm);
  const [error, setError] = useState("");

  const update = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim()) return setError("Please give the dish a name.");
    if (!Number.isFinite(price) || price <= 0) return setError("Price must be a number above 0.");
    onSave({ ...form, name: form.name.trim(), description: form.description.trim(), price });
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
            <input type="number" min="1" step="1" value={form.price} onChange={update("price")} />
          </label>
          <label>
            Image link (optional)
            <input value={form.image} onChange={update("image")} placeholder="https://..." />
          </label>
          <label className="op-switch">
            <input type="checkbox" checked={form.isAvailable} onChange={update("isAvailable")} />
            <span className="op-switch-track" aria-hidden="true" />
            Available to order
          </label>

          {error && <p className="op-form-error">{error}</p>}

          <div className="op-modal-actions">
            <button type="button" className="button button-small button-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="button button-small button-primary">{dish ? "Save changes" : "Add dish"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---------- Part 3: the "are you sure?" delete popup ----------
function DeleteConfirm({ dish, onConfirm, onClose }) {
  return (
    <div className="op-modal-backdrop" onClick={onClose}>
      <div className="op-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="delete-title">Are you sure you want to delete this item?</h2>
        <p><strong>{dish.name}</strong> will be removed from your menu. You can't undo this.</p>
        <div className="op-modal-actions">
          <button type="button" className="button button-small button-outline" onClick={onClose}>Keep it</button>
          <button type="button" className="button button-small button-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Part 4: the page itself ----------
const filters = [
  { id: "all", label: "All" },
  { id: "available", label: "Available" },
  { id: "soldout", label: "Sold out" },
];

export default function Menu() {
  const [dishes, setDishes] = useState(sampleDishes);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null); // null = popup closed, "new" = adding, a dish = editing it
  const [deleting, setDeleting] = useState(null); // the dish waiting for "are you sure?"

  // Which dishes to show, after the search box and the filter tabs.
  const shown = dishes.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesFilter =
      filter === "all" || (filter === "available" ? dish.isAvailable : !dish.isAvailable);
    return matchesSearch && matchesFilter;
  });

  const countFor = (id) =>
    id === "all" ? dishes.length : dishes.filter((d) => (id === "available" ? d.isAvailable : !d.isAvailable)).length;

  const toggleAvailable = (id) =>
    setDishes(dishes.map((d) => (d._id === id ? { ...d, isAvailable: !d.isAvailable } : d)));

  const saveDish = (saved) => {
    if (editing === "new") {
      setDishes([{ ...saved, _id: `dish-${Date.now()}` }, ...dishes]);
    } else {
      setDishes(dishes.map((d) => (d._id === saved._id ? saved : d)));
    }
    setEditing(null);
  };

  const deleteDish = () => {
    setDishes(dishes.filter((d) => d._id !== deleting._id));
    setDeleting(null);
  };

  return (
    <div className="op-page">
      <div className="op-container">
        <OwnerPageHeader eyebrow="Catalog" title="Your menu" description="Add dishes, change prices, and mark what's sold out.">
          <button type="button" className="button button-small button-primary" onClick={() => setEditing("new")}>
            <Plus size={18} /> Add dish
          </button>
        </OwnerPageHeader>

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
      </div>

      {editing && <DishForm dish={editing === "new" ? null : editing} onSave={saveDish} onClose={() => setEditing(null)} />}
      {deleting && <DeleteConfirm dish={deleting} onConfirm={deleteDish} onClose={() => setDeleting(null)} />}
    </div>
  );
}
