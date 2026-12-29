import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "Top 10 — Discover the Best, Ranked", template: "%s | Top 10" },
  description: "Explore researched Top 10 rankings across anime, games, movies, dramas, technology, websites and more.",
  applicationName: "Top 10",
  metadataBase: new URL("https://top-10-dun-two.vercel.app"),
  openGraph: { type: "website", siteName: "Top 10", title: "Top 10 — Discover the Best, Ranked", description: "Explore researched rankings across the things you watch, play, learn and use." }
};
function Header() { return <header className="site-header"><a className="brand" href="/" aria-label="Top 10 home"><span className="brand-mark">10</span><span>Top 10</span></a><nav className="nav-links" aria-label="Main navigation"><a href="/categories">Categories</a><a href="/search">Search</a><a href="/about">About</a></nav></header>; }
function Footer() { return <footer className="site-footer"><div className="footer-inner"><div><a className="footer-brand" href="/">Top 10 ↗</a><div className="footer-note">Good picks. Clearly ranked. Worth exploring.</div></div><nav className="footer-links" aria-label="Footer navigation"><a href="/categories">Categories</a><a href="/search">Search</a><a href="/about">About</a><a href="/contact">Contact</a></nav></div></footer>; }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><div className="site-shell"><Header />{children}<Footer /></div></body></html>; }
