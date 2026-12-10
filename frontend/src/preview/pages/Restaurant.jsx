import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Icon, ShopHeader, ShopFooter } from "../components";
import { useCart } from "../CartContext";
import { menu, menuTabs, restaurants, money } from "../data";

const img = "/figma/restaurant";

// Restaurant page with its menu (Figma 166:3766). Only Artisan Pizza Lab is designed, so other
// restaurants reuse its menu with their own name and photo.
export default function Restaurant() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [tab, setTab] = useState("Popular Items");
  const [justAdded, setJustAdded] = useState(null);

  const fromList = restaurants.find((r) => r.id === id);
  const isArtisan = !fromList || fromList.id === "artisan-pizza-lab";
  const name = isArtisan ? "Artisan Pizza Lab" : fromList.name;
  const tags = isArtisan ? "Italian • Wood-fired Pizza • Halal Friendly • Organic Sourdough" : fromList.tags;
  const heroImage = isArtisan ? `${img}/pepperoni-pizza.png` : fromList.image;

  const dishes = tab === "Popular Items" ? menu : menu.filter((dish) => dish.tab === tab);

  // Puts the dish in the cart and shows "Added" on its button for a moment.
  function handleAdd(dish) {
    addItem(dish);
    setJustAdded(dish.id);
    setTimeout(() => setJustAdded(null), 1200);
  }

  return (
    <div className="gp-shop">
      <ShopHeader showSearch />

      <main className="gp-shop-main gp-rest-main">
        <div className="gp-row gp-between gp-rest-topbar">
          <Link to="/preview/restaurants" className="gp-row gp-gap-4 gp-rest-back">
            <Icon src={`${img}/arrow-left.svg`} w={13.333} />
            Back to Restaurants
          </Link>
          <div className="gp-row gp-gap-8">
            <span className="gp-rest-round"><Icon src={`${img}/heart.svg`} w={15.333} h={14.068} /></span>
            <span className="gp-rest-round"><Icon src={`${img}/share.svg`} w={13.8} h={15.333} /></span>
          </div>
        </div>

        <section className="gp-rest-hero">
          <div className="gp-rest-hero-photo">
            <img src={heroImage} alt={name} />
            <div className="gp-row gp-gap-4 gp-rest-hero-badges">
              <span className="gp-rest-glass gp-rest-verified">
                <Icon src={`${img}/verified.svg`} w={13.933} h={13.3} />
                Verified Partner
              </span>
              <span className="gp-rest-glass">Wood-Fired</span>
            </div>
          </div>

          <div className="gp-rest-hero-info">
            <div className="gp-row gp-between">
              <span className="gp-rest-open">OPEN NOW • KITCHEN LIVE</span>
              <span className="gp-row gp-gap-4">
                <span className="gp-rest-rating">
                  <Icon src={`${img}/star.svg`} w={13.333} h={12.667} />
                  4.8
                </span>
                <span className="gp-rest-rating-count">(420+)</span>
              </span>
            </div>
            <h1 className="gp-rest-title">{name}</h1>
            <p className="gp-rest-tags">{tags}</p>

            <div className="gp-rest-stats">
              <div>
                <Icon src={`${img}/clock.svg`} w={15} />
                <strong>20–30 min</strong>
                <span>Delivery Time</span>
              </div>
              <div className="gp-rest-stat-middle">
                <Icon src={`${img}/scooter.svg`} w={15} h={10.5} />
                <strong>$1.99</strong>
                <span>Delivery Fee</span>
              </div>
              <div>
                <Icon src={`${img}/basket.svg`} w={16.482} h={14.25} />
                <strong>$15.00</strong>
                <span>Min. Order</span>
              </div>
            </div>

            <p className="gp-row gp-gap-8 gp-rest-eco">
              <Icon src={`${img}/leaf.svg`} w={12.463} h={12.461} />
              Zero plastic packaging &amp; 100% biodegradable boxes
            </p>
          </div>
        </section>

        <div className="gp-row gp-between gp-rest-tabs-row">
          <div className="gp-row gp-gap-4">
            {menuTabs.map((t) => (
              <button key={t} type="button" className={`gp-rest-tab ${tab === t ? "is-active" : ""}`} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          <span className="gp-rest-showing">Showing {dishes.length} artisanal dishes</span>
        </div>

        <div className="gp-rest-grid">
          {dishes.map((dish) => (
            <article className="gp-rest-dish" key={dish.id}>
              <div className={`gp-rest-dish-photo ${dish.drink ? "is-drink" : ""}`}>
                {dish.drink ? (
                  <>
                    <span className="gp-rest-drink-circle"><Icon src={`${img}/drink.svg`} w={36} /></span>
                    <span className="gp-rest-chilled">Chilled • 330ml</span>
                  </>
                ) : (
                  <img src={dish.image} alt={dish.name} className={dish.tallImage ? "is-tall" : ""} />
                )}
                {dish.badge && <span className="gp-rest-chef">{dish.badge}</span>}
              </div>
              <div className="gp-rest-dish-body">
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
                {dish.extra && <span className="gp-rest-extra">{dish.extra}</span>}
              </div>
              <div className="gp-row gp-between gp-rest-dish-foot">
                <strong className="gp-rest-price">{money(dish.price)}</strong>
                <button type="button" className={`gp-rest-add ${justAdded === dish.id ? "is-added" : ""}`} onClick={() => handleAdd(dish)}>
                  {justAdded === dish.id ? "✓ Added" : (<><Icon src={`${img}/plus.svg`} w={10.5} /> Add</>)}
                </button>
              </div>
            </article>
          ))}

          {tab === "Popular Items" && (
            <aside className="gp-rest-story">
              <span className="gp-rest-story-icon"><Icon src={`${img}/flame.svg`} w={16} h={19} /></span>
              <h3>The 48-Hour Ferment</h3>
              <p>
                Every dough ball is cold-fermented for 48 hours and baked in our 850°F stone oven, giving you a
                leopard-spotted crust that is crisp, airy, and easily digestible.
              </p>
              <span className="gp-row gp-gap-4 gp-rest-story-note">
                <Icon src={`${img}/utensils.svg`} w={11} h={14.667} />
                Made to order in real-time
              </span>
            </aside>
          )}
        </div>
      </main>

      <ShopFooter />
    </div>
  );
}
