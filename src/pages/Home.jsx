import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { searchMovies, getPopularMovies } from "../services/api";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const fetchedMovies = await getPopularMovies();
        setMovies(fetchedMovies);
      } catch (error) {
        console.log("Error fetching movies:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setError("Please enter a search query.");
      return;
    }
    if (loading) return;
    setLoading(true);

    try {
      const searchResults = await searchMovies(searchQuery);
      console.log("Search results:", searchResults);
      setMovies(searchResults);
      setError(null);
    } catch (error) {
      console.log("Error searching movies:", error);
      setError("An error occurred while searching. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
    console.log("Search clicked:", searchQuery);
  };

  return (
    <div className="Home">
      <form
        onSubmit={handleSearch}
        className="search-form flex justify-end gap-2 m-4"
      >
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input border p-2 rounded"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          type="submit"
          className="search-button gap-2 bg-blue-500 text-white p-2 rounded  hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading text-center m-4">Loading...</div>
      ) : (
        <div className="movies-grid m-4 border p-2 text-center border-gray-700 bg-white-800 flex flex-col justify-between gap-4">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
