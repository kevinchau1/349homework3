import { useState, useEffect } from "react";
import "./App.css";
const API_KEY = "36785d27174c52e35bb716664b6c99d6";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img
        className="mov mov-image"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={`image: ${movie.title}`}
      />
      <h1 className="mov mov-title">{movie.title}</h1>
      <p className="mov mov-release">Release Date: {movie.release_date}</p>
      <p className="mov mov-rating">
        Rating: {movie.vote_average === 0 ? "No Rating" : movie.vote_average}
      </p>
    </div>
  );
};

const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      style={{ marginRight: "5px" }}
      type="text"
      placeholder="Search for a movie.."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-bar"
    />
  );
};

const Pagination = ({ page, totalPages, onPrevious, onNext }) => {
  return (
    <div id="page-container">
      <button className="btn btn-previous" onClick={onPrevious}>
        Previous
      </button>
      <p className="page-txt">
        Page {page} of {totalPages}
      </p>
      <button className="btn btn-next" onClick={onNext}>
        Next
      </button>
    </div>
  );
};

const App = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [mode, setMode] = useState("popular");
  const [search, setSearch] = useState("");
  const [filterOption, setFilterOption] = useState("");

  // Fetch Movies based on mode
  useEffect(() => {
    const fetchMovies = async () => {
      let url = "";

      if (mode === "popular") {
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;
      } else if (mode === "search") {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&page=${page}&query=${search}`;
      } else if (mode === "filter") {
        url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&sort_by=${filterOption}&page=${page}`;
      }

      try {
        const res = await fetch(url);
        const data = await res.json();
        setMovies(data.results);
        setTotalPages(data.total_pages);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMovies();
  }, [page, mode, search, filterOption]);

  // Handle Pagination
  const handleNext = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const handlePrevious = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  // Handle Search
  useEffect(() => {
    if (!search) {
      setMode("popular");
      setPage(1);
    } else {
      setMode("search");
      setPage(1);
    }
  }, [search]);

  // Handle Filter Change
  const handleFilterChange = (e) => {
    const value = e.target.value;
    setFilterOption(value);
    setPage(1);
    if (value === "default") {
      setMode("popular");
    } else {
      setMode("filter");
    }
  };

  return (
    <div>
      <div className="main-header">
        <h1>Movie Explorer</h1>
        <div className="navigation-bar">
          <SearchBar search={search} setSearch={setSearch} />
          <select id="select-filter" onChange={handleFilterChange}>
            <option value="default">Sort By</option>
            <option value="release_date.asc">Release Date (Asc)</option>
            <option value="release_date.desc">Release Date (Desc)</option>
            <option value="vote_average.asc">Rating (Asc)</option>
            <option value="vote_average.desc">Rating (Desc)</option>
          </select>
        </div>
      </div>

      <div className="movie-container">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>No movies found.</p>
        )}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
};
export default App;
