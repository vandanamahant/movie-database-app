import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  return (
    <div className="container">
      <h1>Your Favorites</h1>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="movie-grid">
          {favorites.map((m) => (
            <Link to={`/details/${m.id}`} key={m.id} className="movie-card">
              <img 
                src={`https://image.tmdb.org/t/p/w500${m.poster_path}`} 
                alt={m.title} 
                className="poster"
              />
              <div className="movie-info">
                <h3>{m.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;