const known: Record<string, { title: string; description: string }> = {
  anime: { title: "Anime", description: "Explore focused anime rankings, characters, stories and recommendations." },
  games: { title: "Games", description: "Explore game rankings by genre, platform, budget and play style." },
  movies: { title: "Movies", description: "Discover movie rankings, hidden gems and films worth watching." },
  dramas: { title: "Dramas", description: "Find dramas and television stories from around the world." },
  "web-series": { title: "Web Series", description: "Explore streaming shows and web series worth your time." },
  websites: { title: "Websites", description: "Discover useful, entertaining and unusual websites." }
};
export function generateMetadata({ params }: { params: { slug: string } }) {
  const category = known[params.slug];
  return { title: category ? category.title : "Category", description: category?.description ?? "Explore Top 10 lists by category." };
}
export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = known[params.slug];
  const title = category?.title ?? params.slug.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase());
  return <main className="page-main">
    <span className="eyebrow">Explore category</span><h1>{title}</h1>
    <p className="page-lead">{category?.description ?? "A home for focused Top 10 rankings in this category."}</p>
    <section className="blank-panel"><div><strong>Lists will appear here.</strong><p>We’ll add and publish rankings after the content is supplied and approved.</p></div></section>
  </main>;
}