import FilmCard from "./FilmCard";

function FilmGrid({ films }) {
  return (
    <div className="film-grid">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  );
}

export default FilmGrid;
