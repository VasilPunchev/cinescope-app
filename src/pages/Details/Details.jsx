import { useParams } from "react-router-dom";
import movies from "../../data/movies";
import "./Details.css";

function Details() {
  const { movieId } = useParams();

  const movie = movies.find((m) => m.id === Number(movieId));

  if (!movie) {
    return <p>Movie not found</p>;
  }

  return (
    <section className="details">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="details__content">
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>
        <p>⭐ Rating: {movie.rating}</p>
      </div>
    </section>
  );
}

export default Details;