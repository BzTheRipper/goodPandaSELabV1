import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components";
import { useCart } from "../CartContext";
import { categories, popularMeals, money } from "../data";

const img = "/figma/home";

// Customer home page (Figma 10:1037): greeting, search, categories, promo banner, popular meals.
export default function Home() {
  const { count, addItem } = useCart();
  const [activeCategory, setActiveCategory] = useState("Pizza");

  return (
    <div className="gp-home">
      <header className="gp-home-header">
        <div className="gp-home-header-inner">
          <button className="gp-home-menu" type="button" aria-label="Menu">
            <Icon src={`${img}/menu.svg`} w={21} h={14} />
          </button>

          <div className="gp-row gp-gap-16">
            <Link to="/preview" className="gp-row gp-gap-4 gp-home-brand">
              <Icon src={`${img}/paw.svg`} w={21.75} h={20.6} />
              <span>Good Panda</span>
            </Link>
            <span className="gp-home-deliver">
              <Icon src={`${img}/pin.svg`} w={10.667} h={13.333} />
              <span className="gp-home-deliver-text">
                <small>Deliver to</small>
                <strong>124 Park Avenue</strong>
              </span>
              <Icon src={`${img}/chevron-down.svg`} w={11} h={4.317} />
            </span>
          </div>

          <nav className="gp-home-nav">
            <Link to="/preview/restaurants" className="gp-home-nav-active">Explore Menu</Link>
            <span>Deals &amp; Offers</span>
            <span>Drone Delivery</span>
            <Link to="/preview/order-confirmed">Track Order</Link>
          </nav>

          <div className="gp-row gp-gap-16">
            <Link to="/preview/cart" className="gp-home-cart" aria-label="Cart">
              <Icon src={`${img}/bag.svg`} w={12.721} h={15.721} />
              <span className="gp-home-cart-count">{count}</span>
            </Link>
            <span className="gp-row gp-gap-4">
              <span className="gp-home-avatar">🐼<span className="gp-home-avatar-dot" /></span>
              <strong className="gp-home-user">Alex</strong>
            </span>
          </div>
        </div>
      </header>

      <section className="gp-home-hero">
        <div className="gp-home-glow gp-home-glow-1" />
        <div className="gp-home-glow gp-home-glow-2" />
        <div className="gp-home-hero-inner">
          <div>
            <div className="gp-row gp-gap-4">
              <span className="gp-home-pill-dark"><span className="gp-home-pill-dot" />Good Panda Special</span>
              <span className="gp-home-pill-mint">Fast Delivery</span>
            </div>
            <h1 className="gp-home-title">Hi, Alex! 🐼</h1>
            <p className="gp-home-subtitle">What are you craving today?</p>
          </div>

          <Link to="/preview/restaurants" className="gp-home-search">
            <span className="gp-row gp-gap-4 gp-home-search-field">
              <Icon src={`${img}/search.svg`} w={14.157} h={14.147} />
              <span>Pizza, Burgers...</span>
            </span>
            <span className="gp-home-search-button">
              <Icon src={`${img}/filter.svg`} w={12} />
            </span>
          </Link>
        </div>
      </section>

      <main className="gp-home-main">
        <section>
          <div className="gp-row gp-between">
            <h2 className="gp-home-h2">Categories</h2>
            <Link to="/preview/restaurants" className="gp-row gp-gap-4 gp-home-see-all">
              See all <Icon src={`${img}/arrow-right.svg`} w={8.667} />
            </Link>
          </div>
          <div className="gp-home-categories">
            {categories.map((category) => {
              const active = category.name === activeCategory;
              return (
                <button
                  key={category.name}
                  type="button"
                  className={`gp-home-category ${active ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(category.name)}
                >
                  <span className="gp-home-category-emoji">{category.emoji}</span>
                  <span className="gp-home-category-name">{category.name}</span>
                  <span className="gp-home-category-dot" />
                </button>
              );
            })}
          </div>
        </section>

        <section className="gp-home-promo">
          <div className="gp-home-promo-glow" />
          <div>
            <span className="gp-home-pill-mint gp-home-promo-badge">FREE DELIVERY</span>
            <h2 className="gp-home-promo-title">Order with Good Panda</h2>
            <span className="gp-home-promo-code">
              <Icon src={`${img}/ticket.svg`} w={10.833} h={8.667} />
              Use code GOODPANDA
            </span>
          </div>
          <div className="gp-home-promo-graphic">
            <span>🥡</span>
          </div>
        </section>

        <section>
          <div className="gp-row gp-gap-8">
            <h2 className="gp-home-h2">Popular Meals</h2>
            <span className="gp-home-count">4 Items</span>
          </div>
          <p className="gp-home-caption">Handcrafted favorites near you</p>

          <div className="gp-home-meals">
            {popularMeals.map((meal) => (
              <article className="gp-home-meal" key={meal.id}>
                <Link to="/preview/restaurants/artisan-pizza-lab" className="gp-home-meal-photo">
                  <img src={meal.image} alt={meal.name} />
                  <span className="gp-home-badge gp-home-badge-time">
                    <Icon src={`${img}/clock.svg`} w={11.667} />
                    {meal.time}
                  </span>
                  {meal.favorite && (
                    <span className="gp-home-favorite">
                      <Icon src={`${img}/heart.svg`} w={13.333} h={12.233} />
                    </span>
                  )}
                  <span className="gp-home-badge gp-home-badge-rating">
                    <Icon src={`${img}/star.svg`} w={11.667} h={11.083} />
                    {meal.rating}
                  </span>
                </Link>
                <div className="gp-home-meal-body">
                  <h3>{meal.name}</h3>
                  <button className="gp-home-add" type="button" onClick={() => addItem(meal)} aria-label={`Add ${meal.name} to cart`}>
                    <img src={`${img}/add-to-cart.png`} alt="" />
                  </button>
                  <strong className="gp-home-price">{money(meal.price)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="gp-home-footer">
        <div className="gp-home-footer-inner">
          <div>
            <div className="gp-row gp-gap-4 gp-home-footer-brand">
              <Icon src={`${img}/leaf.svg`} w={16.995} h={16.992} />
              Good Panda
            </div>
            <p>Ultra-fresh, sustainable gourmet food delivery right to your doorstep.</p>
          </div>
          <nav className="gp-row gp-gap-24 gp-home-footer-links">
            <Link to="/preview/restaurants">Menu</Link>
            <span>Deals</span>
            <span>Eco Drone Fleet</span>
            <Link to="/preview/order-confirmed">Order Tracker</Link>
          </nav>
          <p className="gp-home-footer-copy">© 2024 Good Panda Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
