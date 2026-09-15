import { Link } from 'react-router-dom';
import './Card.css';

export default function Card({ id, title, name, poster_path, release_date, vote_average, media_type }) {
  const displayTitle = title || name || 'Untitled';
  const year = release_date ? release_date.substring(0, 4) : '';
  const typeLabel = media_type ? media_type.toUpperCase() : null;

  const linkPath = media_type === 'person' 
    ? `/actor/${id}` 
    : media_type === 'tv' 
      ? `/tv/${id}` 
      : `/movie/${id}`;

  return (
    <Link to={linkPath} className="movie-card">
      <div className="card-poster-wrapper">
        <img
          src={poster_path ? `https://image.tmdb.org/t/p/w342${poster_path}` : 'https://placehold.co/342x513?text=No+Image'}
          alt={displayTitle}
          loading="lazy"
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{displayTitle}</h3>
      <div className="card-metadata">
          {typeLabel && (
            <span className={`media-badge badge-${media_type}`}>
              {typeLabel}
            </span>
          )}
          {year && <span className="meta-year">{year}</span>}
          {vote_average > 0 && (
            <span className="movie-rating">★ {vote_average.toFixed(1)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}