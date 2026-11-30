function App() {
  return (
    <main className="shell">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="GoodPanda home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          GoodPanda
        </a>
        <span className="status"><span aria-hidden="true">●</span> React frontend ready</span>
      </nav>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">Good things, thoughtfully built</p>
        <h1 id="page-title">A fresh start for <em>GoodPanda.</em></h1>
        <p className="intro">
          Your React workspace is ready. Start shaping the next part of the product here.
        </p>
        <div className="actions">
          <a className="button button-primary" href="#get-started">Get started <span aria-hidden="true">→</span></a>
          <a className="button button-secondary" href="https://react.dev" target="_blank" rel="noreferrer">Read React docs</a>
        </div>
      </section>

      <footer id="get-started" className="footer">Built with React, JavaScript, and Vite.</footer>
    </main>
  )
}

export default App
