import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon, ShopHeader, ShopFooter } from "../components";
import { filterChips, restaurants } from "../data";

const img = "/figma/list";

// Restaurant list (Figma 163:2): search, filter chips and the "Available Near You" grid.
export default function Restaurants() {
  const [chip, setChip] = useState("All");
  const shown = chip === "All" ? restaurants : restaurants.filter((r) => r.chip === chip);

  return (
    <div className="gp-shop">
      <ShopHeader />

      <main className="gp-shop-main">
        <section className="gp-list-hero">
          <span className="gp-list-eyebrow">
            <Icon src={`${img}/bolt.svg`} w={10.667} h={13.333} />
            Ultra-fast delivery in 20–35 mins
          </span>
          <h1 className="gp-list-title">Curated flavours, handpicked for you.</h1>
          <p className="gp-list-subtitle">
            Explore top-rated local dining, artisanal kitchens, and chef specials
            <br />
            delivered right to your door.
          </p>

          <div className="gp-list-search">
            <Icon src={`${img}/search.svg`} w={16.8} className="gp-list-search-icon" />
            <span className="gp-list-search-text">Artisan Pizza Lab</span>
            <Link to="/preview/restaurants/artisan-pizza-lab" className="gp-list-search-button">Find Food</Link>
          </div>

          <div className="gp-list-chips">
            {filterChips.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`gp-list-chip ${chip === c.name ? "is-active" : ""}`}
                onClick={() => setChip(c.name)}
              >
                <Icon src={c.icon} w={c.w} h={c.h} />
                {c.name}
              </button>
            ))}
          </div>
        </section>

        <div className="gp-row gp-between gp-list-toolbar">
          <div className="gp-row gp-gap-8">
            <h2 className="gp-list-h2">Available Near You</h2>
            <span className="gp-list-count">{shown.length} Spots</span>
          </div>
          <div className="gp-row gp-gap-4">
            <span className="gp-list-sort-label">Sort by:</span>
            <span className="gp-list-sort">
              Most Popular
              <Icon src={`${img}/sort-chevron.svg`} w={9} h={5.55} />
            </span>
          </div>
        </div>

        <div className="gp-list-grid">
          {shown.map((r) => (
            <Link to={`/preview/restaurants/${r.id}`} className="gp-list-card" key={r.id}>
              <div className="gp-list-card-photo">
                <img src={r.image} alt={r.name} className={r.tallImage ? "is-tall" : ""} />
                <span className="gp-list-card-shade" />
                {r.badge && (
                  <span className="gp-list-card-badge" style={{ background: r.badge.color }}>{r.badge.text}</span>
                )}
                <span className="gp-list-card-meta">
                  <span className="gp-list-glass">
                    <Icon src={`${img}/clock.svg`} w={10.5} h={12.25} />
                    {r.time}
                  </span>
                  <span className="gp-list-glass">
                    <Icon src={`${img}/star.svg`} w={11.667} h={11.083} />
                    {r.rating}
                  </span>
                </span>
              </div>
              <div className="gp-list-card-body">
                <div className="gp-row gp-between">
                  <h3>{r.name}</h3>
                  <Icon src={`${img}/arrow-up-right.svg`} w={10.833} />
                </div>
                <p>{r.tags}</p>
                <div className="gp-row gp-between gp-list-card-foot">
                  {r.freeDelivery ? (
                    <span className="gp-row gp-gap-4 gp-list-free">
                      <Icon src={`${img}/check-circle.svg`} w={13.333} />
                      {r.fee}
                    </span>
                  ) : (
                    <span className="gp-row gp-gap-4 gp-list-fee">
                      <Icon src={`${img}/scooter.svg`} w={13.333} h={9.333} />
                      {r.fee}
                    </span>
                  )}
                  <span className="gp-list-price">{r.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <ShopFooter />
    </div>
  );
}
