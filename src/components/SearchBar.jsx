import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const SearchBar = () => {
  const [inputValue, setInputValue] = useState("");
  const navigate = useNavigate();
  const { query } = useParams();

  
  useEffect(() => {
    setInputValue(query || "");
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      navigate(`/search/${inputValue}`);
    }
  };

  return (
    <input
      type="text"
      placeholder="Search movies..."
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      onKeyDown={handleKeyDown}
      className="search-input"
    />
  );
};

export default SearchBar;