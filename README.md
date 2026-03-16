# CinePop 🎬

A modern movie and TV show discovery platform powered by [The Movie Database (TMDB)](https://www.themoviedb.org/) API. Browse trending content, search across movies, TV shows, and actors, view detailed information with cast and trailers, and maintain a personal watchlist.

## Features

- **Browse Movies & TV Shows** — Discover trending, now playing, top rated, and upcoming titles
- **Search** — Multi-search across movies, TV shows, and people with filter tabs
- **Detailed Pages** — View movie/TV show details including cast, trailers, and recommendations
- **Actor Profiles** — Explore actor/actress biographies and filmographies
- **Watchlist** — Save titles to a personal watchlist persisted in localStorage
- **Dark/Light Theme** — Toggle between dark and light modes
- **Responsive Design** — Mobile-first layout with animated sidebar navigation
- **Infinite Scroll** — Seamless content loading with intersection observer
- **Skeleton Loading** — Polished loading states for a smooth user experience

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite](https://vite.dev/) | Build tool & dev server |
| [Redux Toolkit](https://redux-toolkit.js.org/) | State management |
| [React Router](https://reactrouter.com/) | Client-side routing |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [Axios](https://axios-http.com/) | HTTP client |
| [Swiper](https://swiperjs.com/) | Carousel/slider components |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A free [TMDB API](https://developer.themoviedb.org/) account

### Installation

```bash
npm install
```

### Environment Setup

```bash
cp .env.example .env
```

Edit `.env` and add your TMDB credentials:

```env
VITE_TMDB_API_KEY=your_api_key_here
VITE_TMDB_READ_ACCESS_TOKEN=your_access_token_here
```

You can obtain these from your [TMDB account settings](https://www.themoviedb.org/settings/api).

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── context/          # React context providers (ThemeContext)
├── services/         # Axios instance & API configuration
├── store/            # Redux store setup
├── ui/               # Shared UI components (Navbar, Footer, Skeletons)
├── pages/            # Route page components
├── features/         # Feature modules
│   ├── movies/       # Movie components, services, and Redux slice
│   ├── tvShows/      # TV show components, services, and Redux slice
│   ├── search/       # Search components, services, and Redux slice
│   ├── person/       # Person/actor components, services, and Redux slice
│   └── watchlist/    # Watchlist components and Redux slice
├── App.jsx           # Root component with route definitions
├── main.jsx          # Application entry point
└── index.css         # Global styles & theme configuration
```

## Design System

See [design_rules.md](./design_rules.md) for the complete design guidelines including color palette, typography, and component patterns.
