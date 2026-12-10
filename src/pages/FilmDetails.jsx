import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFilmById } from "../api/filmsApi";
import { useFilms } from "../context/FilmsContext";
import { useFavoris } from "../context/FavorisContext";
import FavoriButton from "../components/FavoriButton";
import "../styles/films-crud.css";

function FilmDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { removeFilm } = useFilms();
  const { removeFavori } = useFavoris();

  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getFilmById(id)
      .then((data) => setFilm(data))
      .catch((err) => setError(err.status === 404 ? "introuvable" : err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Supprimer « ${film.titre} » ?`)) return;

    try {
      await removeFilm(film.id);
      removeFavori(film.id);
      navigate("/films");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Chargement...</p>;
  if (error === "introuvable") return <h1>Film introuvable</h1>;
  if (error) return <p className="error">{error}</p>;

  return (
    <article className="details">
      <img className="poster details-poster" src={film.affiche} alt={film.titre} />

      <div className="details-info">
        <div className="details-title">
          <h1>{film.titre}</h1>
          <FavoriButton id={film.id} />
        </div>

        <dl className="details-list">
          <dt>Réalisateur</dt>
          <dd>{film.realisateur}</dd>
          <dt>Genre</dt>
          <dd>{film.genre}</dd>
          <dt>Année de sortie</dt>
          <dd>{film.annee}</dd>
          <dt>Durée</dt>
          <dd>{film.duree} min</dd>
          <dt>Note</dt>
          <dd>{film.note}/10</dd>
        </dl>

        <div className="details-actions">
          <Link to={`/films/modifier/${film.id}`} className="btn btn-primary">
            Modifier
          </Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Supprimer
          </button>
        </div>
      </div>
    </article>
  );
}

export default FilmDetails;
