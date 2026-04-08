import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <img
        className="movie-card__image"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="movie-card__content">
        <h3 className="movie-card__title">{movie.title}</h3>
        <Link className="movie-card__button" to={`/movies/${movie.id}`}>
          Details
        </Link>
      </div>
    </article>
  );
}

export default MovieCard;
