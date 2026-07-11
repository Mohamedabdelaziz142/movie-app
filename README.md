# 🎬 Movie App

A React application built with the TMDB API that allows users to browse movies, TV shows, and actors.

---

## 📦 Tech Stack

- React (Vite)
- React Router
- TMDB API

---

## 📄 Pages

### 🏠 Home Page
- Displays latest/trending movies
- Each movie is clickable → navigates to Movie Details page
- Supports pagination or infinite scroll

### 🎥 Movies Page
- Dynamically updates based on:
  - Selected category from the Movies dropdown (Now Playing, Popular, Top Rated, Upcoming)
  - Selected genre from the Genres filter
- Each movie is clickable → navigates to Movie Details page
- Supports pagination or infinite scroll

### 🎞️ Movie Details Page
- Movie poster, title, overview, runtime, original language
- Top 10 cast members (clickable → Actor Details page)
- Director name
- Genre tags
- At least 5 similar movies (clickable → their own Movie Details page)
- Movie trailer
- Production companies with logos and names
> ⚠️ Requires multiple API calls (details, credits, similar, videos)

### 🧑‍🎤 Actors Page
- Displays trending actors in a grid or carousel
- Each actor is clickable → navigates to Actor Details page

### 👤 Actor Details Page
- Headshot, full name, gender, place of birth
- Birth date (and death date if applicable)
- Popularity ranking
- Biography
- IMDB profile link
- Filmography (5–10 top movies/TV shows)

### 📺 TV Shows Page
- Same structure as Movies page
- Categories: Airing Today, On TV, Popular, Top Rated
- Filterable by genre

### 📺 TV Show Details Page
- Similar structure to Movie Details page
- Season and episode information
- Cast and crew
- Similar shows recommendations

---

## 🧭 Navigation Bar

| Section | Options |
|---|---|
| Movies | Now Playing, Popular, Top Rated, Upcoming |
| TV Shows | Airing Today, On TV, Popular, Top Rated |
| Actors | Trending Actors page |
| Genres | Dynamic list fetched from TMDB API |
| Search | Search movies, TV shows, or actors by name |

---

## 🗂️ Suggested Component Structure

```
src/
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── NavDropdown.jsx
│   │   ├── NavDropdown.css
│   │   ├── SearchBar.jsx
│   │   └── SearchBar.css
│   ├── MovieCard/
│   │   ├── MovieCard.jsx
│   │   └── MovieCard.css
│   ├── ActorCard/
│   │   ├── ActorCard.jsx
│   │   └── ActorCard.css
│   └── TVShowCard/
│       ├── TVShowCard.jsx
│       └── TVShowCard.css
├── pages/
│   ├── Home/
│   │   ├── Home.jsx
│   │   └── Home.css
│   ├── Movies/
│   │   ├── Movies.jsx
│   │   └── Movies.css
│   ├── MovieDetails/
│   │   ├── MovieDetails.jsx
│   │   └── MovieDetails.css
│   ├── Actors/
│   │   ├── Actors.jsx
│   │   └── Actors.css
│   ├── ActorDetails/
│   │   ├── ActorDetails.jsx
│   │   └── ActorDetails.css
│   ├── TVShows/
│   │   ├── TVShows.jsx
│   │   └── TVShows.css
│   └── TVShowDetails/
│       ├── TVShowDetails.jsx
│       └── TVShowDetails.css
├── App.jsx
├── App.css
└── main.jsx
```

---

## 🔑 API Notes

- Base URL: `https://api.themoviedb.org/3`
- Image Base URL: `https://image.tmdb.org/t/p/w500`
- Auth: Bearer Token in Authorization header
- Multiple endpoints needed per details page