import { Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar/NavBar";
import Home from "./pages/Home/Home";
import Movies from "./pages/Movies/Movies";
import Favorites from "./pages/Favorites/Favorites";
import Details from "./pages/Details/Details";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/movies/:movieId" element={<Details />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
