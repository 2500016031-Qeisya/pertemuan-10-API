const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";

async function tmdbFetch(endpoint) {
  if (!API_KEY) {
    throw new Error("API Key TMDB belum diisi di .env.local");
  }

  const separator = endpoint.includes("?") ? "&" : "?";

  const response = await fetch(
    `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`,
  );

  if (!response.ok) {
    throw new Error(`TMDB error: ${response.status}`);
  }

  return response.json();
}

export function getImage(path, size = "w500") {
  return path ? `${IMAGE_URL}/${size}${path}` : null;
}

export async function searchTV(query) {
  const data = await tmdbFetch(
    `/search/tv?query=${encodeURIComponent(query)}&language=en-US`,
  );

  return data.results || [];
}

export async function getTVDetails(id) {
  return tmdbFetch(`/tv/${id}?language=en-US`);
}

export async function getSeasonEpisodes(id, seasonNumber) {
  return tmdbFetch(`/tv/${id}/season/${seasonNumber}?language=en-US`);
}
