# Projet CinéVillage

**CinéVillage** est un site multi-pages permettant aux spectateurs d'un cinéma indépendant de :
* Découvrir une sélection de films tendances dès la page d'accueil.
* Explorer les sorties cinéma de l'année **2024** avec chargement **progressif**.
* Rechercher n'importe quel film en temps réel par titre sans rechargement de page.
* Consulter la fiche détaillée d'un film (synopsis complet, casting, notes critiques et date de sortie DVD formatée en français).

L'ensemble de l'interface est développé **sans framework front-end** afin de maîtriser la manipulation du DOM, la programmation asynchrone (`fetch`, `async/await`, `Promise.all`) et le découpage modulaire en ES6.

## Lien du dépot Github :


* **Dépôt GitHub :** [https://github.com/Rammi17501/projet-cin--village](https://github.com/Rammi17501/projet-cin--village)
* **Branches principales :** `main` (production) • `develop` (intégration)

# Auteur :

- Rami

## 2. Architecture des fichiers

```text
Projet-cinéma/
├── public/
│   └── serve.json            # Règles de routage du serveur local (conservation de ?id=)
├── src/
│   ├── css/
│   │   └── style.css         # Feuille de style globale (thème sombre et grille responsive)
│   └── js/
│       ├── api/
│       │   └── omdbApi.js    # Appels centralisés vers l'API OMDb
│       ├── utils/
│       │   └── helpers.js    # Création des cartes films, dates FR, affiche par défaut
│       ├── index.js          # Logique de la page d'accueil
│       ├── search.js         # Logique de la page de recherche
│       └── movie.js          # Logique de la page de détails d'un film
├── index.html                # Page d'accueil
├── search.html               # Page de recherche
├── movie.html                # Page de détails d'un film
├── vite.config.js            # Configuration du build multi-pages
├── package.json              # Dépendances et scripts npm
├── package-lock.json         # Versions exactes des dépendances
├── .gitignore                # Fichiers ignorés par Git (node_modules, dist, .env)
└── README.md                 # Documentation du projet
```
## 3. Fonctionnement de npm et lancement

Le projet utilise **npm** pour gérer ses deux outils principaux définis dans `package.json` : **Vite** (compilation et serveur de développement) et **Serve** (serveur HTTP de production).

### 1. Installer les dépendances
Télécharge `vite` et `serve` dans le dossier `node_modules/` :

```bash 
npm install
```

>  Windows (PowerShell) : Si `npm` est bloqué par la sécurité Windows, exécuter une fois :
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

### 2. Configurer la clé API OMDb
Ouvrir `src/js/api/omdbApi.js` et vérifier que `API_KEY` contient la clé activée via [omdbapi.com](https://www.omdbapi.com/apikey.aspx) :
```javascript
const API_KEY = 'a1410912';
```

### 3. Commandes npm disponibles

* **`npm run dev`** : Lance le serveur de développement Vite avec rechargement automatique à chaque modification du code.
* **`npm run build`** : Compile et optimise les 3 pages HTML, le CSS et les scripts JS dans le dossier `dist/` (et y copie automatiquement `public/serve.json`).
* **`npm start`** : Exécute `serve dist` pour héberger localement le site compilé sur **`http://localhost:3000`**.

---

## 4. Fonctionnalités et bonus implémentés

En plus des fonctionnalités demandées, plusieurs améliorations ont été ajoutées :

* **Recherche dynamique avec *debouncing* (`search.js`) :** La recherche se lance automatiquement 350 ms après la fin de la saisie (dès 3 caractères) sans recharger la page (`preventDefault`), évitant les appels inutiles à l'API.
* **Chargement parallèle (`index.js`) :** Les 6 films tendances sont récupérés simultanément via `Promise.all()` pour accélérer l'affichage.
* **Ajout des films 2024 :** Chaque résultat de recherche 2024 est complété par un appel court (`plot=short`) afin d'afficher un résumé directement sur sa carte.
* **Formatage des dates en français (`helpers.js`) :** Conversion des dates DVD anglophones (ex. `14 May 2024`) au format français (`14/05/2024`).
* **Gestion des affiches manquantes :** Remplacement automatique par une image de secours (`FALLBACK_POSTER` + `onerror`) si l'affiche OMDb est absente (`N/A`) ou cassée.
* **Build multi-pages (`vite.config.js`) :** Configuration Rollup générant un bundle dédié pour `index.html`, `search.html` et `movie.html`.
* **Interface responsive en thème sombre (`style.css`) :** Adaptation automatique de la grille de films sur ordinateur, tablette et mobile.

---

## 5. Correctifs de bugs

* **Erreur `Too many results.` sur les films de 2024 :** Le mot-clé `'the'` dépassait la limite de résultats d'OMDb. Remplacé par `'night'` dans `src/js/index.js`.
* **Perte du paramètre `?id=` sur `movie.html` :** Le serveur `serve` supprimait l'identifiant du film lors de la redirection d'URL. Résolu en ajoutant `"cleanUrls": false` dans `public/serve.json`.
* **Affichage de `Index of dist/` et erreur `404` sur `/search` :** Ajout des règles `rewrites` dans `public/serve.json` pour rediriger `/`, `/search` et `/movie` vers leurs fichiers `.html` respectifs.
* **Rechargement involontaire lors de la recherche :** Ajout de `event.preventDefault()` sur la soumission du formulaire dans `src/js/search.js`.

---

## 6. Workflow Git

Chaque étape du projet a été développée sur une branche dédiée puis fusionnée dans `develop` via Pull Request avant la mise en production sur `main` :

* `feature/project-setup` : Initialisation du projet, `package.json` et `vite.config.js`
* `feature/omdb-api` : Service API OMDb et fonctions utilitaires
* `feature/home-page` : Page d'accueil (tendances et sorties 2024)
* `feature/search-page` : Page de recherche en temps réel et pagination
* `feature/movie-details` : Page de détails d'un film
* `feature/styles` : Feuille de style CSS responsive
* `fix/movies-2024` : Configuration de `public/serve.json` et correctif de recherche 2024
