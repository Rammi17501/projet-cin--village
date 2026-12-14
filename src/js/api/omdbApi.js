const API_KEY = 'a1410912';
const BASE_URL = 'https://www.omdbapi.com/';

async function fetchOmdb(params) {
  const query = new URLSearchParams({ apikey: API_KEY, ...params }).toString();
  const cached = sessionStorage.getItem(query);
  if (cached) return JSON.parse(cached);

  const response = await fetch(`${BASE_URL}?${query}`);
  const data = await response.json();

  if (data.Response === 'False') {
    throw new Error(data.Error || 'Film introuvable.');
  }

  sessionStorage.setItem(query, JSON.stringify(data));
  return data;
}

export const searchMovies = (title, page = 1, year = '') =>
  fetchOmdb({ s: title, type: 'movie', page, ...(year && { y: year }) });

export const getMovieById = (id, plot = 'full') =>
  fetchOmdb({ i: id, plot });

export const getMovieByTitle = (title) =>
  fetchOmdb({ t: title, type: 'movie', plot: 'short' });