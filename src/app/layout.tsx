import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "Top 10 — Discover the Best, Ranked", template: "%s | Top 10" },
  description: "Explore researched Top 10 rankings across anime, games, movies, dramas, technology, websites and more.",
  applicationName: "Top 10",
  metadataBase: new URL("https://top-10-dun-two.vercel.app"),
  openGraph: { type: "website", siteName: "Top 10", title: "Top 10 — Discover the Best, Ranked", description: "Explore researched rankings across the things you watch, play, learn and use." }
};
function Header() { return <header className="site-header"><Link className="brand" href="/" aria-label="Top 10 home"><span className="brand-mark">10</span><span>Top 10</span></Link><nav className="nav-links" aria-label="Main navigation"><Link href="/categories">Categories</Link><Link href="/search">Search</Link><Link href="/about">About</Link></nav></header>; }
function Footer() { return <footer className="site-footer"><div className="footer-inner"><div><Link className="footer-brand" href="/">Top 10 ↗</Link><div className="footer-note">Good picks. Clearly ranked. Worth exploring.</div></div><nav className="footer-links" aria-label="Footer navigation"><Link href="/categories">Categories</Link><Link href="/search">Search</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></div></footer>; }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><div className="site-shell"><Header />{children}<Footer /></div></body></html>; }
