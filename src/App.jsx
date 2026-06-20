import "./App.css";
import { useState, useEffect } from "react";
import SearchMovie from "./components/SearchMovie";
import MovieList from "./components/MovieList";

function App() {
  const BASE_URL = "https://api.tvmaze.com/search/shows?q=";
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  async function fetchMovies(query) {
    const response = await fetch(`${BASE_URL}${query}`);
    const data = await response.json();

    const formattedMovies = data.map((item) => {
      return {
        id: item.show.id,
        Title: item.show.name,
        Year: item.show.premiered?.split("-")[0],
        Genre: item.show.genres.join(", "),
        poster: item.show.image?.medium,
      };
    });

    setMovies(formattedMovies);
  }

  useEffect(() => {
    fetchMovies("batman");
  }, []);

  function formHandling(e) {
    e.preventDefault();

    if (!search.trim()) return;

    fetchMovies(search);
    setSearch("");
  }

  return (
    <div className="container">
      <SearchMovie
        search={search}
        setSearch={setSearch}
        formHandling={formHandling}
      />
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
