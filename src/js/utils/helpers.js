export const FALLBACK_POSTER = 'https://placehold.co/300x450/1a1d27/9ca3af?text=Affiche+indisponible';


export function createMovieCard(movie, showPlot = false) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;
  const plotHtml = showPlot && movie.Plot && movie.Plot !== 'N/A'
    ? `<p class="card-plot">${movie.Plot}</p>`
    : '';

  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <img src="${poster}" alt="${movie.Title}" onerror="this.src='${FALLBACK_POSTER}'" />
    <div class="card-body">
      <h3>${movie.Title}</h3>
      <p class="muted">${movie.Year}</p>
      ${plotHtml}
      <a href="movie.html?id=${movie.imdbID}" class="btn btn-primary">En savoir plus</a>
    </div>
  `;
  return card;
}


export function formatFrenchDate(dateStr) {
  if (!dateStr || dateStr === 'N/A') return 'Non disponible';

  const months = {
    Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
    Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12',
  };

  const parts = dateStr.split(' ');
  if (parts.length === 3 && months[parts[1]]) {
    return `${parts[0].padStart(2, '0')}/${months[parts[1]]}/${parts[2]}`;
  }
  return dateStr;
}