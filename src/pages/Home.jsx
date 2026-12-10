import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <span className="eyebrow">Votre cinémathèque personnelle</span>
      <h1>CinéThèque</h1>
      <p>
        Parcourez votre collection de films, recherchez un titre, filtrez par
        genre, ajoutez, modifiez ou supprimez des fiches et gardez vos films
        préférés sous la main.
      </p>
      <Link to="/films" className="btn btn-primary">
        Découvrir les films
      </Link>
    </section>
  );
}

export default Home;
