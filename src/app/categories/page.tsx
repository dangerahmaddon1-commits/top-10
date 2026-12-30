const categories = [
  {
    "slug": "anime",
    "title": "Anime",
    "description": "Anime series, films, characters, genres and recommendations."
  },
  {
    "slug": "manga",
    "title": "Manga",
    "description": "Manga series, creators, genres and reading recommendations."
  },
  {
    "slug": "games",
    "title": "Video Games",
    "description": "PC, console and mobile games, genres and gaming guides."
  },
  {
    "slug": "mobile-games",
    "title": "Mobile Games",
    "description": "Android and iOS games, including free and low-spec picks."
  },
  {
    "slug": "movies",
    "title": "Movies",
    "description": "Films across genres, countries, eras and streaming platforms."
  },
  {
    "slug": "tv-shows",
    "title": "TV Shows",
    "description": "Television series, seasons, characters and viewing guides."
  },
  {
    "slug": "dramas",
    "title": "Dramas",
    "description": "Korean, Chinese, Japanese, Turkish and other international dramas."
  },
  {
    "slug": "web-series",
    "title": "Web Series",
    "description": "Web-first series and streaming originals."
  },
  {
    "slug": "documentaries",
    "title": "Documentaries",
    "description": "Documentary films and series covering real-world subjects."
  },
  {
    "slug": "books",
    "title": "Books",
    "description": "Fiction, non-fiction, authors and reading recommendations."
  },
  {
    "slug": "comics",
    "title": "Comics & Graphic Novels",
    "description": "Comic books, graphic novels, characters and publishers."
  },
  {
    "slug": "music",
    "title": "Music",
    "description": "Artists, albums, genres, songs and music discoveries."
  },
  {
    "slug": "technology",
    "title": "Technology",
    "description": "Devices, software, innovations and practical tech guides."
  },
  {
    "slug": "apps",
    "title": "Apps",
    "description": "Useful apps for productivity, creativity, learning and entertainment."
  },
  {
    "slug": "websites",
    "title": "Websites",
    "description": "Useful, educational, entertaining and unusual websites."
  },
  {
    "slug": "ai-tools",
    "title": "AI Tools",
    "description": "AI websites, assistants, creative tools and productivity services."
  },
  {
    "slug": "gadgets",
    "title": "Gadgets",
    "description": "Consumer electronics, accessories and everyday tech."
  },
  {
    "slug": "education",
    "title": "Education",
    "description": "Learning resources, courses, study tools and educational platforms."
  },
  {
    "slug": "science",
    "title": "Science",
    "description": "Scientific discoveries, concepts, inventions and explainers."
  },
  {
    "slug": "history",
    "title": "History",
    "description": "Historical events, people, places and eras."
  },
  {
    "slug": "travel",
    "title": "Travel",
    "description": "Destinations, attractions, experiences and travel guides."
  },
  {
    "slug": "food",
    "title": "Food & Drink",
    "description": "Dishes, cuisines, recipes and food discoveries."
  },
  {
    "slug": "sports",
    "title": "Sports",
    "description": "Sports, teams, athletes, competitions and equipment."
  },
  {
    "slug": "fitness",
    "title": "Fitness",
    "description": "Exercise, training, sports activities and fitness resources."
  },
  {
    "slug": "automotive",
    "title": "Automotive",
    "description": "Cars, motorcycles, vehicles and automotive technology."
  },
  {
    "slug": "business",
    "title": "Business",
    "description": "Companies, entrepreneurship, brands and business resources."
  },
  {
    "slug": "finance",
    "title": "Personal Finance",
    "description": "Money concepts, financial tools and educational resources."
  },
  {
    "slug": "lifestyle",
    "title": "Lifestyle",
    "description": "Everyday interests, practical guides and lifestyle discoveries."
  },
  {
    "slug": "nature",
    "title": "Nature & Wildlife",
    "description": "Animals, plants, ecosystems and natural wonders."
  },
  {
    "slug": "space",
    "title": "Space & Astronomy",
    "description": "Planets, missions, astronomy and space exploration."
  },
  {
    "slug": "architecture",
    "title": "Architecture",
    "description": "Buildings, design, landmarks and architectural styles."
  },
  {
    "slug": "art-design",
    "title": "Art & Design",
    "description": "Artists, visual styles, design tools and creative work."
  },
  {
    "slug": "photography",
    "title": "Photography",
    "description": "Cameras, photographers, techniques and photo inspiration."
  },
  {
    "slug": "internet-culture",
    "title": "Internet Culture",
    "description": "Online trends, creators, communities and digital culture."
  },
  {
    "slug": "mythology",
    "title": "Mythology & Folklore",
    "description": "Myths, legends, folklore and cultural stories."
  },
  {
    "slug": "language",
    "title": "Language",
    "description": "Languages, dictionaries, learning methods and linguistics."
  },
  {
    "slug": "careers",
    "title": "Careers & Jobs",
    "description": "Career paths, job resources, workplace skills and professions."
  },
  {
    "slug": "home-garden",
    "title": "Home & Garden",
    "description": "Home improvement, gardening, decor and practical household guides."
  },
  {
    "slug": "fashion",
    "title": "Fashion & Beauty",
    "description": "Clothing, style, grooming and beauty topics."
  },
  {
    "slug": "pets",
    "title": "Pets",
    "description": "Pet care resources, breeds, animals and accessories."
  },
  {
    "slug": "video-filmmaking",
    "title": "Video & Filmmaking",
    "description": "Cameras, editing tools, creators and production techniques."
  },
  {
    "slug": "events",
    "title": "Events & Festivals",
    "description": "Festivals, cultural events and notable celebrations."
  }
];

export const metadata = { title: "All Categories", description: "Browse Top 10 rankings across entertainment, technology, education, travel and more." };

export default function CategoriesPage() {
  return <main className="page-main"><span className="eyebrow">Explore Top 10</span><h1>All categories</h1><p className="page-lead">Browse the subjects covered by Top 10. These category pages are ready for researched lists; no rankings have been pre-filled.</p><div className="directory-grid">{categories.map((category, index) => <a className="directory-card" href={`/categories/${category.slug}`} key={category.slug}><span className="directory-number">{String(index + 1).padStart(2, "0")}</span><span className="directory-arrow" aria-hidden="true">↗</span><h2>{category.title}</h2><p>{category.description}</p></a>)}</div></main>;
}
