import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './CategoryPage.css';

const token = import.meta.env.VITE_TMDB_TOKEN;

const CATEGORY_MAP = {
  movie: {
    'now-playing': { endpoint: 'now_playing', title: 'Now Playing Movies' },
    'popular': { endpoint: 'popular', title: 'Popular Movies' },
    'top-rated': { endpoint: 'top_rated', title: 'Top Rated Movies' },
    'upcoming': { endpoint: 'upcoming', title: 'Upcoming Movies' }
  },
  tv: {
    'airing-today': { endpoint: 'airing_today', title: 'TV Shows Airing Today' },
    'on-tv': { endpoint: 'on_the_air', title: 'Currently On TV' },
    'popular': { endpoint: 'popular', title: 'Popular TV Shows' },
    'top-rated': { endpoint: 'top_rated', title: 'Top Rated TV Shows' }
  }
};

function CategoryPage({ type }) {
  const { category } = useParams();
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const categoryConfig = CATEGORY_MAP[type]?.[category];

  useEffect(() => {
    setPage(1);
  }, [type, category]);

  useEffect(() => {
    if (!categoryConfig) return;

    window.scrollTo(0, 0);
    setLoading(true);

    async function fetchCategoryData() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${type}/${categoryConfig.endpoint}?page=${page}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        if (!response.ok) throw new Error('Failed to fetch category data');
        const data = await response.json();
        setItems(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCategoryData();
  }, [type, category, page, categoryConfig]);

  if (!categoryConfig) {
    return <div className="page category-page"><h2>Category Not Found</h2></div>;
  }

  return (
    <div className="page category-page">
      <h2 className="category-header">{categoryConfig.title}</h2>

      {loading ? (
        <div className="loading-spinner">Loading...</div>
      ) : (
        <>
          <div className="category-grid">
            {items.map((item) => {
              const title = item.title || item.name;
              const date = item.release_date || item.first_air_date;
              const year = date && date.length >= 4 ? date.slice(0, 4) : 'TBA';
              const rating = item.vote_count > 0 && item.vote_average > 0
                ? `⭐ ${item.vote_average.toFixed(1)}`
                : 'NR';

              return (
                <Link to={`/${type}/${item.id}`} key={item.id} className="category-card">
                  <div className="card-img">
                    <img
                      src={item.poster_path ? `https://image.tmdb.org/t/p/w342${item.poster_path}` : 'https://placehold.co/342x513?text=No+Poster'}
                      alt={title}
                    />
                  </div>
                  <div className="card-info">
                    <p className="card-title">{title}</p>
                    <div className="card-meta">
                      <span className="card-year">{year}</span>
                      <span className="card-rating">{rating}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage(prev => prev - 1)}
              className="pagination-btn"
            >
              Previous
            </button>
            <span className="page-info">Page {page} of {totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(prev => prev + 1)}
              className="pagination-btn"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CategoryPage;