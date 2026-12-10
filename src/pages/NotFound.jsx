import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="notfound">
      <h1>Page introuvable</h1>
      <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn btn-primary">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;
