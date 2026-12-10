import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FilmList from "./pages/FilmList";
import Favoris from "./pages/Favoris";
import FilmDetails from "./pages/FilmDetails";
import AddFilm from "./pages/AddFilm";
import EditFilm from "./pages/EditFilm";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div>
      <Navbar />
      <main className="container main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/films" element={<FilmList />} />
          <Route path="/films/ajouter" element={<AddFilm />} />
          <Route path="/films/modifier/:id" element={<EditFilm />} />
          <Route path="/films/:id" element={<FilmDetails />} />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
