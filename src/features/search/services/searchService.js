import { tmdbApi } from '../../../services/api';

export const searchService = {
    searchMulti: ({ query, page = 1 }) =>
        tmdbApi.get('/search/multi', {
            params: {
                query,
                page,
                include_adult: false,
            },
        }),
};
