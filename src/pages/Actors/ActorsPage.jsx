import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ActorsPage.css';

const token = import.meta.env.VITE_TMDB_TOKEN;

function ActorsPage() {
  const [actors, setActors] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    async function fetchPopularActors() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/person/popular?page=${page}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await response.json();
        setActors(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPopularActors();
  }, [page]);

  return (
    <div className="page actors-page">
      <h2 className="actors-header">Popular Actors</h2>

      {loading ? (
        <div className="loading-spinner">Loading...</div>
      ) : (
        <>
          <div className="actors-grid">
            {actors.map((actor) => (
              <Link to={`/actor/${actor.id}`} key={actor.id} className="actor-card">
                <div className="actor-card-img">
                  <img
                    src={
                      actor.profile_path
                        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                        : 'https://placehold.co/185x278?text=No+Image'
                    }
                    alt={actor.name}
                  />
                </div>
                <div className="actor-card-info">
                  <p className="actor-card-name">{actor.name}</p>
                  <p className="actor-card-known">
                    {actor.known_for?.map((m) => m.title || m.name).slice(0, 2).join(', ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>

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

export default ActorsPage;