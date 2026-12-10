import { Link, NavLink } from "react-router-dom";

function Navbar() {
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
          <NavLink to="/favoris">Favoris</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
