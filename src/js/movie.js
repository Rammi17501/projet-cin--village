import { getMovieById } from './api/omdbApi.js';
import { FALLBACK_POSTER, formatFrenchDate } from './utils/helpers.js';

const statusText = document.getElementById('movie-status');
const detailsContainer = document.getElementById('movie-details');

async function initMovie() {
  const id = new URLSearchParams(window.location.search).get('id');

  if (!id) {
    statusText.textContent = 'Aucun film sélectionné.';
    statusText.classList.add('error');
    return;
  }

  try {
    const movie = await getMovieById(id, 'full');
    const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;
    const genres = movie.Genre ? movie.Genre.split(',').map((g) => `<span class="badge">${g.trim()}</span>`).join('') : '';
    const ratings = movie.Ratings?.length
      ? movie.Ratings.map((r) => `<div class="rating-box"><small>${r.Source}</small><strong>${r.Value}</strong></div>`).join('')
      : '<p>Aucune note disponible.</p>';

    detailsContainer.innerHTML = `
      <img src="${poster}" alt="${movie.Title}" onerror="this.src='${FALLBACK_POSTER}'" />
      <div>
        <h1>${movie.Title}</h1>
        <p class="muted">${movie.Year} • ${movie.Runtime} • Réalisateur : ${movie.Director}</p>
        <div>${genres}</div>

        <h3>Synopsis complet</h3>
        <p>${movie.Plot !== 'N/A' ? movie.Plot : 'Résumé indisponible.'}</p>

        <h3>Acteurs</h3>
        <p>${movie.Actors}</p>

        <h3>Date de sortie en DVD</h3>
        <p>${formatFrenchDate(movie.DVD)}</p>

        <h3>Notes</h3>
        <div class="ratings">${ratings}</div>
      </div>
    `;

    statusText.classList.add('hidden');
    detailsContainer.classList.remove('hidden');
  } catch (err) {
    statusText.textContent = `Erreur : ${err.message}`;
    statusText.classList.add('error');
  }
}

initMovie();