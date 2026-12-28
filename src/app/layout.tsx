import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Top 10 — Lists Worth Exploring",
    template: "%s | Top 10"
  },
  description:
    "Explore carefully curated Top 10 lists across games, movies, dramas, web series, anime, and more.",
  applicationName: "Top 10",
  metadataBase: new URL("https://top-10.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}