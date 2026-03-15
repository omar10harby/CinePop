import { tmdbApi } from '../../../services/api';

export const movieService = {
    getTrending: () => tmdbApi.get('/trending/movie/day'),
    getNowPlaying: () => tmdbApi.get('/movie/now_playing'),
    getTopRated: () => tmdbApi.get('/movie/top_rated'),
    getUpcoming: () => tmdbApi.get('/movie/upcoming'),
    getMovieDetails: (id) => tmdbApi.get(`/movie/${id}`, {
        params: { append_to_response: 'credits,videos,similar,recommendations' },
    }),
    discoverMovies: ({ genre, sort = 'popularity.desc', page = 1 }) =>
        tmdbApi.get('/discover/movie', {
            params: {
                sort_by: sort,
                with_genres: genre || undefined,
                page,
            },
        }),
    getGenres: () => tmdbApi.get('/genre/movie/list'),
};
