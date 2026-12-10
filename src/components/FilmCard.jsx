import { Link } from "react-router-dom";
import FavoriButton from "./FavoriButton";

function FilmCard({ film }) {
  return (
    <article className="film-card">
      <div className="film-card-poster">
        <img src={film.affiche} alt={film.titre} className="poster" />
        <FavoriButton id={film.id} />
      </div>

      <div className="film-card-body">
        <h3>{film.titre}</h3>
        <p className="film-meta">
          <span className="genre-tag">{film.genre}</span>
          <span>{film.annee}</span>
        </p>
        <p className="film-rating">★ {film.note}/10</p>
        <Link to={`/films/${film.id}`} className="btn btn-primary">
          Voir les détails
        </Link>
      </div>
    </article>
  );
}

export default FilmCard;
