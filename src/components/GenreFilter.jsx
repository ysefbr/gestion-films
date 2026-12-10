import { GENRES } from "../utils/genres";

function GenreFilter({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="genre-film">Genre</label>
      <select
        id="genre-film"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Tous les genres</option>
        {GENRES.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </div>
  );
}

export default GenreFilter;
