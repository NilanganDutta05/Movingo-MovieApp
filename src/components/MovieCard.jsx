const MovieCard = ({ movie }) => {
  const onFavClick = () => {
    alert("Clicked");
    console.log("Fav clicked");
  };
  return (
    <div className="movie-card display justify-between border p-2 rounded bg-gray-100">
      <div className="movie-poster">
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
        <div className="movie-overlay">
          <button className="fav-btn" onClick={onFavClick}>
            ❤️
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date ? movie.release_date.split('-')[0] : "Unknown Year"}</p>
      </div>
    </div>
  );
};

export default MovieCard;
