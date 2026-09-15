import { useState, useEffect } from 'react';
import Card from '../../components/Card/Card';
import './GenrePage.css';

const token = import.meta.env.VITE_TMDB_TOKEN;

function GenrePage() {
  const [mediaType, setMediaType] = useState('movie'); // 'movie' or 'tv'
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Fetch Genre List when media type changes
  useEffect(() => {
    async function fetchGenres() {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/genre/${mediaType}/list`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        const genreList = data.genres || [];
        setGenres(genreList);
        if (genreList.length > 0) {
          setSelectedGenre(genreList[0].id); // Select first genre by default
        }
      } catch (err) {
        console.error('Failed to fetch genres:', err);
      }
    }
    setPage(1);
    fetchGenres();
  }, [mediaType]);

  // Fetch items filtered by selected genre
  useEffect(() => {
    if (!selectedGenre) return;

    window.scrollTo(0, 0);
    setLoading(true);

    async function fetchByGenre() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/discover/${mediaType}?with_genres=${selectedGenre}&page=${page}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        setItems(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        console.error('Failed to fetch content:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchByGenre();
  }, [mediaType, selectedGenre, page]);

  return (
    <div className="page genre-page">
      {/* Type Selector Header */}
      <div className="genre-header-controls">
        <h2>Explore by Genre</h2>
        <div className="type-toggle">
          <button
            className={`toggle-btn ${mediaType === 'movie' ? 'active' : ''}`}
            onClick={() => setMediaType('movie')}
          >
            Movies
          </button>
          <button
            className={`toggle-btn ${mediaType === 'tv' ? 'active' : ''}`}
            onClick={() => setMediaType('tv')}
          >
            TV Shows
          </button>
        </div>
      </div>

      {/* Genre Pills Row */}
      <div className="genre-pills">
        {genres.map((g) => (
          <button
            key={g.id}
            className={`pill-btn ${selectedGenre === g.id ? 'selected' : ''}`}
            onClick={() => {
              setSelectedGenre(g.id);
              setPage(1);
            }}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      {loading ? (
        <div className="loading-spinner">Loading...</div>
      ) : (
        <>
          <div className="category-grid">
            {items.map((item) => (
              <Card
                key={item.id}
                id={item.id}
                title={item.title}
                name={item.name}
                poster_path={item.poster_path}
                release_date={item.release_date || item.first_air_date}
                vote_average={item.vote_average}
                media_type={mediaType}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="pagination-btn">
              Previous
            </button>
            <span className="page-info">Page {page} of {totalPages}</span>
            <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="pagination-btn">
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default GenrePage;