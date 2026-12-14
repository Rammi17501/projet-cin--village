import { searchMovies } from './api/omdbApi.js';
import { createMovieCard } from './utils/helpers.js';

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const resultsGrid = document.getElementById('search-results');
const statusText = document.getElementById('search-status');
const loadMoreBtn = document.getElementById('load-more-btn');

let currentQuery = '';
let currentPage = 1;
let timer = null;

async function runSearch(reset = true) {
  const query = input.value.trim();

  if (reset) {
    currentQuery = query;
    currentPage = 1;
    resultsGrid.innerHTML = '';
    loadMoreBtn.classList.add('hidden');
  }

  statusText.classList.remove('error');

  if (currentQuery.length < 3) {
    statusText.textContent = 'Tapez au moins 3 caractères.';
    return;
  }

  statusText.textContent = 'Recherche en cours...';

  try {
    const data = await searchMovies(currentQuery, currentPage);
    data.Search.forEach((movie) => resultsGrid.appendChild(createMovieCard(movie, false)));

    statusText.textContent = `${data.totalResults} film(s) trouvé(s)`;

    if (currentPage * 10 < Number(data.totalResults)) {
      loadMoreBtn.classList.remove('hidden');
    } else {
      loadMoreBtn.classList.add('hidden');
    }
  } catch (err) {
    statusText.textContent = err.message;
    statusText.classList.add('error');
    loadMoreBtn.classList.add('hidden');
  }
}


form.addEventListener('submit', (event) => {
  event.preventDefault();
  runSearch(true);
});


input.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => runSearch(true), 350);
});

loadMoreBtn.addEventListener('click', () => {
  currentPage++;
  runSearch(false);
});