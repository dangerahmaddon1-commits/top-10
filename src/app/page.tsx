import Link from "next/link";
const categories = [
  { slug: "anime", name: "Anime", description: "Series, films, characters and recommendations.", tone: "violet" },
  { slug: "games", name: "Video Games", description: "PC, console and mobile games.", tone: "green" },
  { slug: "movies", name: "Movies", description: "Films across genres and countries.", tone: "blue" },
  { slug: "dramas", name: "Dramas", description: "Korean and international dramas.", tone: "rose" },
  { slug: "technology", name: "Technology", description: "Devices, software and innovations.", tone: "amber" },
  { slug: "websites", name: "Websites", description: "Useful and interesting sites.", tone: "cyan" }
];
export default function HomePage() {
  return <main>
    <section className="hero wrap"><div className="hero-copy"><span className="eyebrow">Discover • Compare • Choose</span><h1>Find your next<br/><em>top ten.</em></h1><p>Explore focused, researched rankings across entertainment, games, technology and more. Clear picks, useful details and a reason behind every rank.</p><Link className="button button-dark" href="/categories">Explore categories <span aria-hidden="true">↗</span></Link></div><div className="hero-art" aria-label="Top 10 editorial cover artwork" role="img"><div className="art-window"><span className="art-kicker">THE TOP 10 GUIDE</span><strong>Find the<br/>right pick.</strong><span className="art-index">01 — 10</span><small>CURATED RANKINGS</small></div><span className="art-sticker">GOOD PICKS<br/>START HERE</span></div></section>
    <section className="categories-section wrap" id="categories"><div className="section-heading"><div><span className="eyebrow">Explore your interests</span><h2>Browse categories</h2></div><Link className="text-link" href="/categories">View all categories ↗</Link></div><div className="category-grid">{categories.map((category,index)=><Link className={`category-card tone-${category.tone}`} href={`/categories/${category.slug}`} key={category.slug}><span className="category-number">{String(index+1).padStart(2,"0")}</span><span className="category-arrow" aria-hidden="true">↗</span><h3>{category.name}</h3><p>{category.description}</p><span className="card-bottom">Explore category <span aria-hidden="true">→</span></span></Link>)}</div></section>
    <section className="empty-feature wrap"><div><span className="eyebrow">Research-led rankings</span><h2>Useful lists. Clear reasons.</h2><p>This space is reserved for approved Top 10 rankings. We will research topics, check sources and add each list only after your review.</p><Link className="feature-link" href="/about">How Top 10 works →</Link></div><div className="empty-preview"><span>TOP 10</span><div className="empty-play">10</div><small>RANKING COVER AREA</small></div></section>
  </main>;
}
