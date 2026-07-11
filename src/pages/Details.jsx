import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchDataFromApi } from "../utils/api";

const Details = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDataFromApi(`/movie/${id}`)
      .then((res) => {
        setMovie(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    
    if (!favorites.find((fav) => fav.id === movie.id)) {
      const updatedFavorites = [...favorites, movie];
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      alert("Added to Favorites! ❤️");
    } else {
      alert("Already in Favorites.");
    }
  };

  if (loading) return <div className="spinner"></div>;

  return (
    <div className="details-page">
      <img 
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
        alt={movie.title} 
      />
      <div className="movie-info">
        <h1>{movie.title}</h1>
        <p><strong>Released:</strong> {movie.release_date}</p>
        <p><strong>Rating:</strong> {movie.vote_average.toFixed(1)}/10</p>
        <p>{movie.overview}</p>
        <button className="fav-btn" onClick={handleAddToFavorites}>
          Add to Favorites ❤️
        </button>
      </div>
    </div>
  );
};

export default Details;