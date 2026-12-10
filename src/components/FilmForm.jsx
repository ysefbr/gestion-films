import { useState } from "react";
import { GENRES } from "../utils/genres";
import { validateFilm } from "../utils/validation";
import "../styles/films-crud.css";

const EMPTY_FILM = {
  titre: "",
  realisateur: "",
  genre: "",
  annee: "",
  duree: "",
  note: "",
  affiche: "",
};

function FilmForm({ initialValues = EMPTY_FILM, onSubmit, submitLabel }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateFilm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSubmit({
      titre: values.titre.trim(),
      realisateur: values.realisateur.trim(),
      genre: values.genre,
      annee: Number(values.annee),
      duree: Number(values.duree),
      note: Number(values.note),
      affiche: values.affiche.trim(),
    });
  }

  return (
    <form className="film-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="titre">Titre</label>
        <input id="titre" name="titre" type="text" value={values.titre} onChange={handleChange} />
        {errors.titre && <p className="field-error">{errors.titre}</p>}
      </div>

      <div className="field">
        <label htmlFor="realisateur">Réalisateur</label>
        <input id="realisateur" name="realisateur" type="text" value={values.realisateur} onChange={handleChange} />
        {errors.realisateur && <p className="field-error">{errors.realisateur}</p>}
      </div>

      <div className="field">
        <label htmlFor="genre">Genre</label>
        <select id="genre" name="genre" value={values.genre} onChange={handleChange}>
          <option value="">-- Choisir un genre --</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
        {errors.genre && <p className="field-error">{errors.genre}</p>}
      </div>

      <div className="field">
        <label htmlFor="annee">Année</label>
        <input id="annee" name="annee" type="number" value={values.annee} onChange={handleChange} />
        {errors.annee && <p className="field-error">{errors.annee}</p>}
      </div>

      <div className="field">
        <label htmlFor="duree">Durée (minutes)</label>
        <input id="duree" name="duree" type="number" value={values.duree} onChange={handleChange} />
        {errors.duree && <p className="field-error">{errors.duree}</p>}
      </div>

      <div className="field">
        <label htmlFor="note">Note</label>
        <input id="note" name="note" type="number" step="0.1" value={values.note} onChange={handleChange} />
        {errors.note && <p className="field-error">{errors.note}</p>}
      </div>

      <div className="field">
        <label htmlFor="affiche">Affiche (URL)</label>
        <input id="affiche" name="affiche" type="url" value={values.affiche} onChange={handleChange} />
        {errors.affiche && <p className="field-error">{errors.affiche}</p>}
      </div>

      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
    </form>
  );
}

export default FilmForm;
