# 🎬 MovieHub

A modern, feature-rich movie and TV show discovery app built with Next.js, React, TypeScript, and Tailwind CSS. Search, filter, and explore trending movies and series using the OMDb API.

---

## 🚀 Features
- **Instant Search:** Search for movies and TV shows by title.
- **Filters:**
  - Filter by type: Movie, Series, Episode, or All.
  - Filter by year of release (dropdown).
- **Trending Section:** Shows random trending movies when no search query is active.
- **Responsive UI:** Clean, mobile-friendly, and dark mode ready.
- **Animations:** Smooth UI transitions with Framer Motion.
- **Pagination:** Easily browse through multiple result pages.
- **Movie Details:** Click a card for full movie/series info.

---

## 🛠️ Tech Stack
- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **UI:** React, Tailwind CSS, Heroicons, Lucide Icons
- **State:** React Context for search and filters
- **API:** [OMDb API](https://www.omdbapi.com/)
- **Animations:** Framer Motion

---

## ⚙️ Getting Started

1. **Clone the repo:**
   ```bash
   git clone https://github.com/yourusername/moviehub.git
   cd moviehub
   ```
2. **Install dependencies:**
   ```bash
   npm install
   # or yarn install
   ```
3. **Configure OMDb API Key:**
   - By default, a demo API key is used for development (`25b344a`).
   - For production, set your own OMDb API key in `.env.local`:
     ```env
     OMDB_API_KEY=your_api_key_here
     ```
4. **Run the app:**
   ```bash
   npm run dev
   # or yarn dev
   ```
5. **Open in browser:**
   - Visit [http://localhost:3000](http://localhost:3000)

---

## 🔎 Usage
- **Search:** Type a movie or show name in the search bar and press Enter or click the search icon.
- **Filter:** Use the Type and Year dropdowns to refine your results. Filters and search work together.
- **Trending:** Clear the search bar to see trending movies.
- **Pagination:** Navigate between result pages using the controls below the results.
- **Movie Details:** Click any card to view detailed info.

---

## 🌐 Environment Variables
- `OMDB_API_KEY` (optional, for production): Your OMDb API key.

---

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License
[MIT](LICENSE)

---

## 🙏 Credits
- [OMDb API](https://www.omdbapi.com/)
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

Enjoy discovering movies and shows with **MovieHub**! 🍿
