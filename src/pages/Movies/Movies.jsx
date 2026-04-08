import { useEffect, useState } from "react";
import MovieCard from "../../components/MovieCard/MovieCard";
import moviesData from "../../data/movies";
import "./Movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(moviesData);
  }, []);

  return (
    <section className="movies">
      <h2>Popular Movies</h2>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default Movies;