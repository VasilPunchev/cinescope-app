const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "PUT_YOUR_API_KEY_HERE";

export async function getPopularMovies() {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );

  const data = await res.json();
  return data.results;
}