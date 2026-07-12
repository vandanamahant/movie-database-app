import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { fetchDataFromApi, IMAGE_BASE_URL, FALLBACK_IMAGE } from "../utils/api";
import noImage from '../assets/no-image.png';

const SearchResults = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const debouncedQuery = useDebounce(query, 500);
  const observer = useRef();

  const lastElementRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  useEffect(() => {
    setResults([]);
    setPage(1);
  }, [debouncedQuery]);

  useEffect(() => {
    if (!debouncedQuery) return;
    setLoading(true);

    fetchDataFromApi(`/search/movie`, { query: debouncedQuery, page })
      .then((res) => {
        setResults((prev) => [...prev, ...(res?.results || [])]);
        setHasMore(res.page < res.total_pages);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [debouncedQuery, page]);

  return (
    <div className="container">
      <h1>Results for "{query}"</h1>
      
      <div className="movie-grid">
        {results.map((m, index) => {
          const isLastElement = results.length === index + 1;
          return (
            <Link
              ref={isLastElement ? lastElementRef : null}
              to={`/details/${m.id}`}
              key={`${m.id}-${index}`}
              className="movie-card"
            >
              <img
                // src={m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : FALLBACK_IMAGE}
                // src={m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : "no-image.png"}
                src={m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : noImage}
                alt={m.title}
                className="poster"
                // onError={(e) => { e.target.src = "no-image.png"; }}
                onError={(e) => { e.target.src = noImage; }}
              />
              <h3>{m.title}</h3>
            </Link>
          );
        })}
      </div>

      {!loading && results.length === 0 && (
        <div className="no-results">
          <h3>movie not faound</h3>
        </div>
      )}

      {loading && <div className="spinner">Loading...</div>}
    </div>
  );
};

export default SearchResults;