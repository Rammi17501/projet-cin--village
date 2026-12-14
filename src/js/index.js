import { getMovieByTitle, getMovieById, searchMovies } from './api/omdbApi.js';
import { createMovieCard } from './utils/helpers.js';

const TRENDING = [
  'Dune: Part Two',
  'Deadpool & Wolverine',
  'Inside Out 2',
  'Oppenheimer',
  'Spider-Man: Across the Spider-Verse',
  'Guardians of the Galaxy Vol. 3',
];

const trendingGrid = document.getElementById('trending-grid');
const trendingStatus = document.getElementById('trending-status');
const grid2024 = document.getElementById('movies-2024-grid');
const status2024 = document.getElementById('movies-2024-status');
const load2024Btn = document.getElementById('load-2024-btn');

let page2024 = 1;

async function loadTrending() {
  try {
    const results = await Promise.all(
      TRENDING.map((title) => getMovieByTitle(title).catch(() => null))
    );
    const movies = results.filter(Boolean);

    if (movies.length === 0) throw new Error('Vérifiez votre clé API OMDb.');

    trendingStatus.classList.add('hidden');
    movies.forEach((movie) => trendingGrid.appendChild(createMovieCard(movie, true)));
  } catch (err) {
    trendingStatus.textContent = `Erreur : ${err.message}`;
    trendingStatus.classList.add('error');
  }
}

async function loadMore2024() {
  load2024Btn.disabled = true;
  status2024.classList.remove('error');
  status2024.textContent = 'Chargement...';

  try {
    const data = await searchMovies('night', page2024, '2024');
    const details = await Promise.all(
      data.Search.map((item) => getMovieById(item.imdbID, 'short').catch(() => item))
    );

    details.forEach((movie) => grid2024.appendChild(createMovieCard(movie, true)));
    status2024.textContent = '';

    if (page2024 * 10 >= Number(data.totalResults)) {
      load2024Btn.classList.add('hidden');
    } else {
      page2024++;
      load2024Btn.disabled = false;
    }
  } catch (err) {
    status2024.textContent = `Erreur : ${err.message}`;
    status2024.classList.add('error');
    load2024Btn.disabled = false;
  }
}
load2024Btn.addEventListener('click', loadMore2024);
loadTrending();