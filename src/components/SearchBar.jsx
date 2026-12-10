function SearchBar({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="search-film">Rechercher</label>
      <input
        id="search-film"
        type="search"
        value={value}
        placeholder="Titre du film..."
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
