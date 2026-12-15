const envApiKey =
  typeof process !== 'undefined' && process.env
    ? process.env.OMDB_API_KEY || process.env.MOVIE_API_KEY
    : '';

export const CONFIG = Object.freeze({
  API_KEY: String(envApiKey || 'a43be4a5').trim(),
  BASE_URL: 'https://www.omdbapi.com/',
});