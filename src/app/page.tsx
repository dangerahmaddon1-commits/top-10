const categories = [
  { slug: "anime", name: "Anime", description: "Ranked guides to anime, characters, worlds and more.", tone: "violet" },
  { slug: "games", name: "Games", description: "Discover games by genre, platform, budget and play style.", tone: "green" },
  { slug: "movies", name: "Movies", description: "Find films worth watching, from classics to new releases.", tone: "blue" },
  { slug: "dramas", name: "Dramas", description: "Explore Korean dramas and series from around the world.", tone: "rose" },
  { slug: "web-series", name: "Web Series", description: "Focused rankings of streaming shows and web series.", tone: "amber" },
  { slug: "websites", name: "Websites", description: "Useful, interesting and entertaining sites worth knowing.", tone: "cyan" }
];

export default function HomePage() {
  return (
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow">Watch it. Search it. Explore it.</span>
          <h1>Find your next<br /><em>top ten.</em></h1>
          <p>Discover focused rankings across the things you watch, play and explore. Every video has a home here, with its own page and a list you can revisit.</p>
          <a className="button button-dark" href="#categories">Explore categories <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-art" aria-label="Top 10 video and ranking preview" role="img">
          <div className="art-window"><span className="art-kicker">THE TOP 10 EDIT</span><strong>Good picks.<br />Ranked.</strong><span className="play-mark">▶</span><small>VIDEO + LISTS</small></div>
          <span className="art-sticker">WATCH<br />& DISCOVER</span>
        </div>
      </section>

      <section className="categories-section wrap" id="categories">
        <div className="section-heading">
          <div><span className="eyebrow">Explore your interests</span><h2>Choose a category</h2></div>
          <p>More categories can be added as the site grows.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a className={`category-card tone-${category.tone}`} href={`/categories/${category.slug}`} key={category.slug}>
              <span className="category-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="category-arrow" aria-hidden="true">↗</span>
              <h3>{category.name}</h3><p>{category.description}</p>
              <span className="card-bottom">Explore category <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="empty-feature wrap" aria-label="Latest lists placeholder">
        <div><span className="eyebrow">Fresh discoveries, coming soon</span><h2>Your next favourite list will live here.</h2><p>This space is reserved for the latest Top 10 pages. We’ll add real rankings only when you provide and approve the content.</p></div>
        <div className="empty-preview"><span>TOP 10</span><div className="empty-play">▶</div><small>VIDEO THUMBNAIL AREA</small></div>
      </section>
    </main>
  );
}