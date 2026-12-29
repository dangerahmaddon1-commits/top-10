export function generateMetadata({ params }: { params: { slug: string } }) {
  const title = params.slug.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase());
  return { title, description: "Watch the companion video and explore the full Top 10 ranking." };
}
export default function ListPage({ params }: { params: { slug: string } }) {
  const title = params.slug.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase());
  return <main className="page-main">
    <span className="eyebrow">Top 10 video and article</span><h1>{title}</h1>
    <p className="page-lead">This page is reserved for its own YouTube video and the complete ranked list.</p>
    <section className="blank-panel"><div><strong>Video embed area</strong><p>The matching YouTube video will appear here when supplied.</p></div></section>
    <section className="blank-panel"><div><strong>Ranked list content area</strong><p>The ten entries, descriptions, sources and update date will be added after approval.</p></div></section>
  </main>;
}