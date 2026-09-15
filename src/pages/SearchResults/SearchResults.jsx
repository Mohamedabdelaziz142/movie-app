import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './SearchResults.css';

const token = import.meta.env.VITE_TMDB_TOKEN;

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    window.scrollTo(0, 0);
    setLoading(true);

    async function fetchSearch() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        // Filter to keep movies, tv shows, and actors
        setResults((data.results || []).filter((i) => ['movie', 'tv', 'person'].includes(i.media_type)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchSearch();
  }, [query]);

  return (
    <div className="page search-page">
      <h2>Search Results for "{query}"</h2>

      {loading ? (
        <div className="loading-spinner">Searching...</div>
      ) : results.length === 0 ? (
        <p className="no-results">No results found.</p>
      ) : (
        <div className="category-grid">
          {results.map((item) => {
            const isPerson = item.media_type === 'person';
            const title = item.title || item.name;
            const path = isPerson ? `/actor/${item.id}` : `/${item.media_type}/${item.id}`;
            const imgPath = isPerson ? item.profile_path : item.poster_path;

            return (
              <Link to={path} key={`${item.media_type}-${item.id}`} className="category-card">
                <div className="card-img">
                  <img
                    src={
                      imgPath
                        ? `https://image.tmdb.org/t/p/w342${imgPath}`
                        : 'https://placehold.co/342x513?text=No+Image'
                    }
                    alt={title}
                  />
                </div>
                <div className="card-info">
                  <p className="card-title">{title}</p>
                  <span className="card-meta">{item.media_type.toUpperCase()}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SearchResults;