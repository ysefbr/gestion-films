import { useFavoris } from "../context/FavorisContext";

function FavoriButton({ id }) {
  const { isFavori, toggleFavori } = useFavoris();
  const active = isFavori(id);
  const label = active ? "Retirer des favoris" : "Ajouter aux favoris";

  return (
    <button
      type="button"
      className={`favori-btn ${active ? "active" : ""}`}
      onClick={() => toggleFavori(id)}
      title={label}
      aria-label={label}
      aria-pressed={active}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}

export default FavoriButton;
