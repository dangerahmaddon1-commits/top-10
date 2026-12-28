const categories = [
  {
    name: "Games",
    description: "Discover standout games, hidden gems, and genre-specific rankings."
  },
  {
    name: "Movies",
    description: "Explore ranked picks across genres, eras, and cinematic universes."
  },
  {
    name: "Dramas & Series",
    description: "Find compelling dramas and web series worth adding to your watchlist."
  },
  {
    name: "Anime",
    description: "Browse focused rankings of anime, characters, arcs, and more."
  },
  {
    name: "More to explore",
    description: "The category system is designed to grow as new topics are added."
  },
  {
    name: "Coming into focus",
    description: "Specific, useful lists with clear criteria and original commentary."
  }
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Top 10 home">
          <span className="brand-mark">10</span>
          <span>top ten.</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero" id="about">
        <span className="eyebrow">Curated lists. Clear answers.</span>
        <h1>Ten picks.<br />One good place to start.</h1>
        <p>
          Explore focused Top 10 lists across the things you watch, play, and
          love. Each list is being built to give you useful context—not just
          another countdown.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href="#categories">Explore categories <span aria-hidden="true">↗</span></a>
          <a className="secondary-link" href="#about">What is Top 10?</a>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="section-heading">
          <h2>Explore by category</h2>
          <span>More topics will be added over time</span>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.name}>
              <strong>{category.name}</strong>
              <span>{category.description}</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        © {new Date().getFullYear()} Top 10. Thoughtful rankings, made for curious people.
      </footer>
    </main>
  );
}