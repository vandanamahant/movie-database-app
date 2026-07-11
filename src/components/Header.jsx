import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">MyMovieApp</div>
      <SearchBar />
      <nav>
        <ul className="nav-list">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/" className="nav-link">Movies</Link></li>
          <li><Link className="nav-link" to="/favorites">Favorites</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;