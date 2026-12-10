import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFilmById } from "../api/filmsApi";
import { useFilms } from "../context/FilmsContext";
import FilmForm from "../components/FilmForm";

function EditFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editFilm } = useFilms();

  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getFilmById(id)
      .then((data) => setFilm(data))
      .catch((err) => setError(err.status === 404 ? "introuvable" : err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(values) {
    try {
      await editFilm(id, values);
      navigate(`/films/${id}`);
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <p>Chargement...</p>;
  if (error === "introuvable") return <h1>Film introuvable</h1>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Modifier un film</h1>
      <FilmForm initialValues={film} onSubmit={handleSubmit} submitLabel="Modifier" />
    </section>
  );
}

export default EditFilm;
