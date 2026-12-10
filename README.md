# CinéThèque – Application web de gestion des films

Mini-projet React.js · GLSI 2 · Année universitaire 2026–2027
Enseignante : Syrine Elayeb

**Membres du groupe :** Yousef benrabea (étudiant A) · Rayen Bzeouich (étudiant B)

## Répartition du travail

| Étudiant | Partie |
| --- | --- |
| A | Données et CRUD : `filmsApi`, `FilmsContext`, validation, `FilmForm`, ajout, modification, détails et suppression |
| B | Navigation, catalogue et favoris : routes, `Navbar`, cartes, recherche et filtre, accueil, page 404, favoris (bonus), styles généraux |

Le détail des contributions est visible dans l'historique des commits et les pull requests.

## Fonctionnalités

- Liste des films sous forme de cartes : affiche, titre, genre, année, note sur 10
- Recherche par titre et filtre par genre, message si aucun résultat
- Page de détails avec les boutons « Modifier » et « Supprimer »
- Ajout et modification avec validation des champs
- Message « Film introuvable » si l'id n'existe pas, et page 404
- **Bonus favoris :** cœur sur chaque carte et sur la page de détails, page `/favoris`, compteur dans la barre de navigation, avec la Context API et le localStorage

## Technologies

HTML5, CSS3, JavaScript, React.js, Vite, React Router, Context API, Fetch API, Git et GitHub.

## Lancement

Il faut deux terminaux : un pour l'API et un pour React.

**1. API REST**

```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start
```

L'API répond sur `http://localhost:3000/movies`.

**2. Application React**

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (en général `http://localhost:5173`).

> L'adresse de l'API est dans `src/api/filmsApi.js`.
> Le cahier des charges parle de `/films`, mais l'API fournie répond sur `/movies`.
> Pour remettre les données de départ : `npm run reset` dans le dossier de l'API.

## Pages

| Page            | Adresse               |
| --------------- | --------------------- |
| Accueil         | `/`                   |
| Liste des films | `/films`              |
| Détails         | `/films/:id`          |
| Ajouter         | `/films/ajouter`      |
| Modifier        | `/films/modifier/:id` |
| Mes favoris     | `/favoris`            |
| Page 404        | `*`                   |

## Organisation du code

```
src/
├── api/filmsApi.js          Appels à l'API REST (GET, POST, PUT, DELETE)
├── context/
│   ├── FilmsContext.jsx     Liste des films + opérations CRUD (Context API)
│   └── FavorisContext.jsx   Favoris, enregistrés dans le localStorage (bonus)
├── components/              Composants réutilisables
│   ├── Navbar, FilmCard, FilmGrid, FavoriButton
│   ├── SearchBar, GenreFilter
│   └── FilmForm             Formulaire commun à l'ajout et à la modification
├── pages/                   Une page par route
│   ├── Home, FilmList, FilmDetails
│   ├── AddFilm, EditFilm, Favoris, NotFound
├── utils/
│   ├── validation.js        Règles de validation du formulaire
│   └── genres.js            Liste des genres
├── App.jsx                  Routes (React Router)
├── main.jsx                 Point d'entrée : routeur et contextes
└── index.css                Styles
```

## Règles de validation

| Champ       | Règle                                                |
| ----------- | ---------------------------------------------------- |
| Titre       | Obligatoire                                          |
| Réalisateur | Obligatoire                                          |
| Genre       | Sélection obligatoire                                |
| Année       | Nombre entre 1888 et l'année actuelle                |
| Durée       | Nombre strictement positif                           |
| Note        | Nombre entre 0 et 10                                 |
| Affiche     | URL `http(s)` valide (extension d'image si présente) |

## Captures d'écran

_(à ajouter pour la présentation)_
