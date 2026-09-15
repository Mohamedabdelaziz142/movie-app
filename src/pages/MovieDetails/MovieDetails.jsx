import { useState, useEffect } from "react"
import { useParams, Link } from 'react-router-dom'
import '../MovieDetails/MovieDetails.css'

const token = import.meta.env.VITE_TMDB_TOKEN

function MovieDetails() {
  const { id } = useParams();
  const [details, setDetails] = useState(null);
  const [credits, setCredits] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [vids, setVids] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    // Reset scroll position to top when switching movies
    window.scrollTo(0, 0);

    async function fetchDetails() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        if (!response.ok) { throw Error('Fetching main details failed') }
        const data = await response.json();
        setDetails(data);
      } catch (err) {
        console.log(err.message);
      }
    }

    async function fetchCredits() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        if (!response.ok) { throw Error('Fetching credits failed') }
        const data = await response.json();
        setCredits(data);
      } catch (err) {
        console.log(err.message);
      }
    }

    async function fetchSimilar() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/similar`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        if (!response.ok) { throw Error('Fetching similar failed') }
        const data = await response.json();
        setSimilar(data.results);
      } catch (err) {
        console.log(err.message);
      }
    }

    async function fetchVids() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        if (!response.ok) { throw Error('Fetching videos failed') }
        const data = await response.json();
        setVids(data.results);
      } catch (err) {
        console.log(err.message);
      }
    }

    setShowTrailer(false);
    fetchDetails();
    fetchCredits();
    fetchSimilar();
    fetchVids();
  }, [id]);

  const director = credits?.crew?.find(member => member.job === "Director");

  const directorJobs = director ? credits?.crew
        ?.filter(member => member.id === director.id && ["Director", "Writer", "Screenplay", "Story"].includes(member.job))
        ?.map(member => member.job)
    : [];

  const hours = details?.runtime ? Math.floor(details.runtime / 60) : 0;
  const mins = details?.runtime ? details.runtime % 60 : 0;
  const topCast = credits?.cast?.slice(0, 10) || [];

  const formattedCurrency = (amount) => {
    return amount && amount > 0 ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount) : 'N/A';
  };

  const getLanguageName = (code) => {
    if (!code) return 'N/A';
    try {
      return new Intl.DisplayNames(['en'], { type: 'language' }).of(code);
    } catch {
      return code.toUpperCase();
    }
  };

  const revenue = formattedCurrency(details?.revenue);
  const budget = formattedCurrency(details?.budget);
  const language = getLanguageName(details?.original_language);
  const trailer = vids?.find(vid => vid.site === "YouTube" && (vid.type === "Trailer" || vid.type === "Teaser"));

  return (
    <div className="page">
      <div className="movie-details">
        {details && (
          <div className="detail">
            <div className="movie-image">
              <img 
                src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : 'https://placehold.co/500x750?text=No+Poster'} 
                alt={details.title} 
              />
            </div>
            <div className="info">
              <h2 className="title">
                {details.title} <span>({details.release_date && details.release_date.length >= 4 ? details.release_date.slice(0, 4) : 'TBA'})</span>
              </h2>
              
              <div className="metadata">
                <span className="release-date">{details.release_date || 'TBA'}</span>
                <span className="separator">•</span>
                <span className="runtime">{hours > 0 ? `${hours}h ${mins}m` : mins > 0 ? `${mins}m` : 'N/A'}</span>
                <span className="separator">•</span>
                <ul className="genres-list">
                  {details.genres?.map((gen) => (
                    <li key={gen.id} className="genre-pill">{gen.name}</li>
                  ))}
                </ul>
              </div>

              <div className="action-row">
                <span className="movie-rating">
                  {details.vote_count > 0 && details.vote_average > 0 
                    ? `⭐ ${details.vote_average.toFixed(1)}` 
                    : 'NR'}
                </span>
                {trailer && (
                  <button className="trailer-btn" onClick={() => setShowTrailer(true)}>
                    ▶ Play Trailer
                  </button>
                )}
              </div>
                
              <h4>Overview</h4>
              <p className="overview">{details.overview || 'No overview available for this movie.'}</p>
            
              {director && (
                <div className="director-credits">
                  <span className="director-name">{director.name}</span>
                  <span className="director-job">{directorJobs.join(", ")}</span>
                </div>
              )}
            </div>

            <div className="facts-grid">
              <div className="fact-item">
                <span className="fact-label">Status</span>
                <span className="fact-value">{details.status || 'N/A'}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Original Language</span>
                <span className="fact-value">{language}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Budget</span>
                <span className="fact-value">{budget}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Revenue</span>
                <span className="fact-value">{revenue}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {credits && topCast.length > 0 && (
        <div className="cast">
          <h4>Top Cast</h4>
          <div className="cast-grid">
            {topCast.map((actor) => (
              <div key={actor.id} className="actor-card">
                <div className="actor-img">
                  <img 
                    src={actor.profile_path ? `https://image.tmdb.org/t/p/w185${actor.profile_path}` : 'https://placehold.co/185x278?text=No+Image'} 
                    alt={actor.name} 
                  />
                </div>
                <div className="actor-info">
                  <p className="actor-name">{actor.name}</p>
                  <p className="character-name">{actor.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {similar && similar.length > 0 && (
        <div className="similar">
          <h4>Similar Movies</h4>
          <div className="similar-grid">
            {similar.map((movie) => (
              <Link to={`/movie/${movie.id}`} key={movie.id} className="similar-card">
                <div className="similar-img">
                  <img 
                    src={movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : 'https://placehold.co/342x513?text=No+Poster'} 
                    alt={movie.title} 
                  />
                </div>
                <div className="similar-info">
                  <p className="similar-title">{movie.title}</p>
                  <div className="similar-meta-row">
                    <span className="similar-year">
                      {movie.release_date && movie.release_date.length >= 4 ? movie.release_date.slice(0, 4) : 'TBA'}
                    </span>
                    <span className="similar-rating">
                      {movie.vote_count > 0 && movie.vote_average > 0 
                        ? `⭐ ${movie.vote_average.toFixed(1)}` 
                        : 'NR'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {showTrailer && trailer && (
        <div className="trailer" onClick={() => setShowTrailer(false)}>
          <div className="content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowTrailer(false)}>&times;</button>
            <div className="iframe-wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title={`${details?.title} Official Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetails;