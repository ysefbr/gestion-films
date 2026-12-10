import { Link, NavLink } from "react-router-dom";
import { useFavoris } from "../context/FavorisContext";

function Navbar() {
  const { favoris } = useFavoris();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">▶</span> CinéThèque
        </Link>

        <nav className="menu">
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/films" end>
            Films
          </NavLink>
          <NavLink to="/films/ajouter">Ajouter</NavLink>
          <NavLink to="/favoris">
            Favoris
            <span className="badge">{favoris.length}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
