import { useState } from "react";
import { useFilms } from "../context/FilmsContext";
import FilmGrid from "../components/FilmGrid";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";

function FilmList() {
  const { films, loading, error } = useFilms();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  const filteredFilms = films.filter((film) => {
    const matchesTitle = film.titre
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesGenre = genre === "" || film.genre === genre;
    return matchesTitle && matchesGenre;
  });

  return (
    <section>
      <h1>Liste des films</h1>

      <div className="filters">
        <SearchBar value={search} onChange={setSearch} />
        <GenreFilter value={genre} onChange={setGenre} />
      </div>

      {filteredFilms.length === 0 ? (
        <p className="empty">Aucun film ne correspond à votre recherche.</p>
      ) : (
        <FilmGrid films={filteredFilms} />
      )}
    </section>
  );
}

export default FilmList;
