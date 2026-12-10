import { useFilms } from "../context/FilmsContext";
import { useFavoris } from "../context/FavorisContext";
import FilmGrid from "../components/FilmGrid";

function Favoris() {
  const { films, loading, error } = useFilms();
  const { isFavori } = useFavoris();

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  const favoriteFilms = films.filter((film) => isFavori(film.id));

  return (
    <section>
      <h1>Mes favoris</h1>

      {favoriteFilms.length === 0 ? (
        <p className="empty">Vous n'avez encore aucun film favori.</p>
      ) : (
        <FilmGrid films={favoriteFilms} />
      )}
    </section>
  );
}

export default Favoris;
