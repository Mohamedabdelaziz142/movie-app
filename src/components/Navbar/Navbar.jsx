import { Link } from "react-router-dom"
import NavDropdown from './NavDropdown'
import './Navbar.css'
import SearchBar from './SearchBar'
/*| Section | Options |
|---|---|
| Movies | Now Playing, Popular, Top Rated, Upcoming |
| TV Shows | Airing Today, On TV, Popular, Top Rated |
| Actors | Trending Actors page |
| Genres | Dynamic list fetched from TMDB API |
| Search | Search movies, TV shows, or actors by name |*/

const NavBar = () => {
  return (
  <nav>
  <div className="logo">
    <Link to="/">🎬 MovieDB</Link>
  </div>

  <div className="nav-links">
    <NavDropdown
        title="Movies"
        options={[
          { label: "Now Playing", path: "/movies/now-playing" },
          { label: "Popular", path: "/movies/popular" },
          { label: "Top Rated", path: "/movies/top-rated" },
          { label: "Upcoming", path: "/movies/upcoming" },
        ]} 
    />
    <NavDropdown 
        title="TV" 
        options={[
          { label: "Airing Today", path: "/tv/airing-today" },
          { label: "On TV", path: "/tv/on-tv" },
          { label: "Popular", path: "/tv/popular" },
          { label: "Top Rated", path: "/tv/top-rated" },
        ]} 
    />

  <Link to="/actors">Actors</Link>

    <NavDropdown 
      title="Genres"
      options={[]} />
  </div>
  <SearchBar/>
</nav>
  )
}

export default NavBar
