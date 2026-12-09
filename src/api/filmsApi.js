const API_URL = "http://localhost:3000/movies";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const error = new Error(`Erreur ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export function getFilms() {
  return request(API_URL);
}

export function getFilmById(id) {
  return request(`${API_URL}/${id}`);
}

export function createFilm(film) {
  return request(API_URL, { method: "POST", body: JSON.stringify(film) });
}

export function updateFilm(id, film) {
  return request(`${API_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(film),
  });
}

export function deleteFilm(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" });
}
