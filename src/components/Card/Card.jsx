import'./Card.css'
import PropTypes from "prop-types"
function Card(props) {
  return (
    <div className='movie-card'>
      <img src={`https://image.tmdb.org/t/p/w500${props.poster_path}`} alt={props.title} />
      <div className="movie-info">
          <p className="movie-title">{props.title}</p>
          <p className="movie-date">{new Date(props.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <span className="movie-rating">⭐ {props.vote_average.toFixed(1)}</span>
       </div>
      </div>
)}

export default Card

Card.propTypes = {
    title: PropTypes.string,
    poster_path: PropTypes.string,
    release_date: PropTypes.string,
    vote_average: PropTypes.number,
}