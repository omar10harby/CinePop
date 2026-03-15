import { configureStore } from '@reduxjs/toolkit';
import moviesReducer from '../features/movies/moviesSlice';
import tvShowsReducer from '../features/tvShows/tvShowsSlice';
import searchReducer from '../features/search/searchSlice';
import personReducer from '../features/person/personSlice';
import watchlistReducer from '../features/watchlist/watchlistSlice';

export const store = configureStore({
    reducer: {
        movies: moviesReducer,
        tvShows: tvShowsReducer,
        search: searchReducer,
        person: personReducer,
        watchlist: watchlistReducer,
    },
});
