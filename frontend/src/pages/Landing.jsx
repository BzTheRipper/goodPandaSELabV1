import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";

const steps = [
  { title: "Find what feels good", text: "Browse nearby restaurants and discover your next favorite meal." },
  { title: "Order in a few taps", text: "Choose your favorites, customize your order, and check out simply." },
  { title: "Enjoy the good part", text: "Follow your order from the kitchen to your doorstep." },
];

// The food cards illustrate the service while restaurant discovery is in development.
function FoodIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="food-card food-card-main">
        <span className="food-illustration bowl" />
        <strong>Comfort bowls</strong>
      </div>
      <div className="food-card food-card-small small-one">
        <span className="food-illustration dumpling" />
        <strong>Little bites</strong>
      </div>
      <div className="food-card food-card-small small-two">
        <span className="food-illustration drink" />
        <strong>Cool sips</strong>
      </div>
    </div>
  );
}

function Landing() {
  return (
    <main className="landing-page">
      <Navigation>
        <div className="nav-actions">
          <Link className="text-button" to="/login">Log in</Link>
          <Link className="button button-primary button-small" to="/signup">Sign up</Link>
        </div>
      </Navigation>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">Something good is always <span>on the way.</span></h1>
          <p className="hero-intro">GoodPanda is building a way to order food from local restaurants.</p>
          <Link className="button button-primary" to="/signup">Create an account</Link>
        </div>
        <FoodIllustration />
      </section>
      <section className="steps-section" aria-labelledby="steps-title">
        <div className="section-heading">
          <h2 id="steps-title">Coming to GoodPanda</h2>
        </div>
        <div className="steps-grid">
          {steps.map(({ title, text }) => (
            <article className="step-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="partner-banner" aria-labelledby="partner-title">
        <h2 id="partner-title">Bring your best dishes to more people.</h2>
        <Link className="button button-light" to="/signup">Become a partner</Link>
      </section>
      <footer className="landing-footer">© 2026 GoodPanda</footer>
    </main>
  );
}

export default Landing;
