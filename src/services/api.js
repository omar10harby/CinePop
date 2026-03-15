import axios from 'axios';

const token = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;
const apiKey = import.meta.env.VITE_TMDB_API_KEY;

export const tmdbApi = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    headers: token ? {
        Authorization: `Bearer ${token}`
    } : {},
    params: !token ? {
        api_key: apiKey,
    } : {},
});

export const imageBaseUrl = 'https://image.tmdb.org/t/p/';
