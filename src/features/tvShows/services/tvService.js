import { tmdbApi } from '../../../services/api';

export const tvService = {
    getTrending: () => tmdbApi.get('/trending/tv/day'),
    getAiringToday: () => tmdbApi.get('/tv/airing_today'),
    getTopRated: () => tmdbApi.get('/tv/top_rated'),
    getPopular: () => tmdbApi.get('/tv/popular'),
    getTvDetails: (id) =>
        tmdbApi.get(`/tv/${id}`, {
            params: { append_to_response: 'credits,videos,similar,recommendations' },
        }),
    discoverTv: ({ genre, sort = 'popularity.desc', page = 1 }) =>
        tmdbApi.get('/discover/tv', {
            params: {
                sort_by: sort,
                with_genres: genre || undefined,
                page,
            },
        }),
    getGenres: () => tmdbApi.get('/genre/tv/list'),
};
