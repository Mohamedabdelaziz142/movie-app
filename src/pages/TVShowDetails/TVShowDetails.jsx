import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../TVShowDetails/TVShowDetails.css';

const token = import.meta.env.VITE_TMDB_TOKEN;

function TVShowDetails() {
  const { id } = useParams(); 
  const [details, setDetails] = useState(null);
  const [credits, setCredits] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [vids, setVids] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function fetchDetails() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/tv/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Fetching TV details failed');
        const data = await response.json();
        setDetails(data);
      } catch (err) {
        console.log(err.message);
      }
    }

    async function fetchCredits() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/tv/${id}/credits`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Fetching TV credits failed');
        const data = await response.json();
        setCredits(data);
      } catch (err) {
        console.log(err.message);
      }
    }

    async function fetchSimilar() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/tv/${id}/similar`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Fetching similar TV shows failed');
        const data = await response.json();
        setSimilar(data.results);
      } catch (err) {
        console.log(err.message);
      }
    }

    async function fetchVids() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/tv/${id}/videos`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Fetching TV videos failed');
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

  const getLanguageName = (code) => {
    if (!code) return 'N/A';
    try {
      return new Intl.DisplayNames(['en'], { type: 'language' }).of(code);
    } catch {
      return code.toUpperCase();
    }
  };

  const topCast = credits?.cast?.slice(0, 10) || [];
  const creators = details?.created_by?.map(c => c.name).join(", ");  
  const networks = details?.networks?.map(n => n.name).join(", ");
  const language = getLanguageName(details?.original_language);
  const trailer = vids?.find(vid => vid.site === "YouTube" && (vid.type === "Trailer" || vid.type === "Teaser"));

  return (
    <div className="page">
      <div className="show-details">
        {details && (
          <div className="detail">
            <div className="show-image">
              <img 
                src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : 'https://placehold.co/500x750?text=No+Poster'} 
                alt={details.name} 
              />
            </div>

            <div className="info">
              <h2 className="title">
                {details.name} <span>({details?.first_air_date && details.first_air_date.length >= 4 ? details.first_air_date.slice(0, 4) : 'TBA'})</span>
              </h2>
              
              <div className="metadata">
                <span className="release-date">{details?.first_air_date || 'TBA'}</span>
                <span className="separator">•</span>
                <span className="runtime">
                  {details?.number_of_seasons} Season{details?.number_of_seasons > 1 ? 's' : ''}
                </span>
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
              <p className="overview">{details.overview || 'No overview available for this show.'}</p>
            
              {creators && (
                <div className="director-credits">
                  <span className="director-name">{creators}</span>
                  <span className="director-job">Creator(s)</span>
                </div>
              )}
            </div>

            <div className="facts-grid">
              <div className="fact-item">
                <span className="fact-label">Status</span>
                <span className="fact-value">{details.status || 'N/A'}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Networks</span>
                <span className="fact-value">{networks || 'N/A'}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Total Episodes</span>
                <span className="fact-value">{details.number_of_episodes || 'N/A'}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Original Language</span>
                <span className="fact-value">{language}</span>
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
              <Link to={`/actor/${actor.id}`} key={actor.id} className="actor-card">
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
              </Link>
            ))}
          </div>
        </div>
      )}

      {similar && similar.length > 0 && (
        <div className="similar">
          <h4>Similar TV Shows</h4>
          <div className="similar-grid">
            {similar.map((tv) => (
              <Link to={`/tv/${tv.id}`} key={tv.id} className="similar-card">
                <div className="similar-img">
                  <img 
                    src={tv.poster_path ? `https://image.tmdb.org/t/p/w342${tv.poster_path}` : 'https://placehold.co/342x513?text=No+Poster'} 
                    alt={tv.name} 
                  />
                </div>
                <div className="similar-info">
                  <p className="similar-title">{tv.name}</p>
                  <div className="similar-meta-row">
                    <span className="similar-year">
                      {tv.first_air_date && tv.first_air_date.length >= 4 ? tv.first_air_date.slice(0, 4) : 'TBA'}
                    </span>
                    <span className="similar-rating">
                      {tv.vote_count > 0 && tv.vote_average > 0 
                        ? `⭐ ${tv.vote_average.toFixed(1)}` 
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
                title={`${details?.name} Official Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TVShowDetails;