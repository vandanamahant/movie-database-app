import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchDataFromApi, IMAGE_BASE_URL, FALLBACK_IMAGE } from "../utils/api";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDataFromApi("/movie/popular").then((res) => {
      setMovies(res?.results || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="spinner"></div>;

  return (
    <div className="container">
      <h1 className="section-title">Popular Movies</h1>
      <div className="movie-grid">
        {movies.map((m) => (
          <Link to={`/details/${m.id}`} key={m.id} className="movie-card">
            <img 
              src={m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : FALLBACK_IMAGE} 
              className="poster" 
              alt={m.title} 
            />
            <div className="movie-info">
              <h3>{m.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;