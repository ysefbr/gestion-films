import { useNavigate } from "react-router-dom";
import { useFilms } from "../context/FilmsContext";
import FilmForm from "../components/FilmForm";

function AddFilm() {
  const { addFilm } = useFilms();
  const navigate = useNavigate();

  async function handleSubmit(film) {
    try {
      await addFilm(film);
      navigate("/films");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <section>
      <h1>Ajouter un film</h1>
      <FilmForm onSubmit={handleSubmit} submitLabel="Ajouter" />
    </section>
  );
}

export default AddFilm;
