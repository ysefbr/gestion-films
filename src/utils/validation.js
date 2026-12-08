function isValidImageUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;

  const match = url.pathname.toLowerCase().match(/\.([a-z0-9]+)$/);
  if (!match) return true;
  return ["jpg", "jpeg", "png", "gif", "webp", "avif", "svg"].includes(match[1]);
}

function isNumber(value) {
  return String(value).trim() !== "" && !isNaN(Number(value));
}

export function validateFilm(values) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (!values.titre.trim()) {
    errors.titre = "Le titre est obligatoire.";
  }

  if (!values.realisateur.trim()) {
    errors.realisateur = "Le réalisateur est obligatoire.";
  }

  if (!values.genre) {
    errors.genre = "Veuillez sélectionner un genre.";
  }

  if (!isNumber(values.annee) || values.annee < 1888 || values.annee > currentYear) {
    errors.annee = `L'année doit être un nombre entre 1888 et ${currentYear}.`;
  }

  if (!isNumber(values.duree) || values.duree <= 0) {
    errors.duree = "La durée doit être un nombre strictement positif.";
  }

  if (!isNumber(values.note) || values.note < 0 || values.note > 10) {
    errors.note = "La note doit être un nombre compris entre 0 et 10.";
  }

  if (!isValidImageUrl(values.affiche.trim())) {
    errors.affiche = "L'affiche doit être une URL d'image valide.";
  }

  return errors;
}
