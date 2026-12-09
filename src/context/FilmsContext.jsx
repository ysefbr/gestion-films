import { createContext, useContext, useEffect, useState } from "react";
import * as filmsApi from "../api/filmsApi";

const FilmsContext = createContext(null);

export function FilmsProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    filmsApi
      .getFilms()
      .then((data) => setFilms(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function addFilm(film) {
    const created = await filmsApi.createFilm(film);
    setFilms((prev) => [...prev, created]);
    return created;
  }

  async function editFilm(id, film) {
    const updated = await filmsApi.updateFilm(id, film);
    setFilms((prev) =>
      prev.map((f) => (String(f.id) === String(id) ? updated : f))
    );
    return updated;
  }

  async function removeFilm(id) {
    await filmsApi.deleteFilm(id);
    setFilms((prev) => prev.filter((f) => String(f.id) !== String(id)));
  }

  const value = { films, loading, error, addFilm, editFilm, removeFilm };

  return <FilmsContext.Provider value={value}>{children}</FilmsContext.Provider>;
}

export function useFilms() {
  const context = useContext(FilmsContext);
  if (!context) {
    throw new Error("useFilms doit être utilisé dans un <FilmsProvider>.");
  }
  return context;
}
