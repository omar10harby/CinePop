import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { movieService } from './services/movieService';

// ── Home ──
export const fetchHomeMovies = createAsyncThunk(
    'movies/fetchHomeMovies',
    async (_, { rejectWithValue }) => {
        try {
            const [trending, nowPlaying, topRated, upcoming] = await Promise.all([
                movieService.getTrending(),
                movieService.getNowPlaying(),
                movieService.getTopRated(),
                movieService.getUpcoming(),
            ]);

            return {
                trending: trending.data.results,
                nowPlaying: nowPlaying.data.results,
                topRated: topRated.data.results,
                upcoming: upcoming.data.results,
            };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// ── Movie Details ──
export const fetchMovieDetails = createAsyncThunk(
    'movies/fetchMovieDetails',
    async (movieId, { rejectWithValue }) => {
        try {
            const response = await movieService.getMovieDetails(movieId);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// ── Discover / Browse ──
export const fetchDiscoverMovies = createAsyncThunk(
    'movies/fetchDiscoverMovies',
    async ({ genreId, sortBy, page }, { rejectWithValue }) => {
        try {
            const response = await movieService.discoverMovies({
                genre: genreId,
                sort: sortBy,
                page,
            });
            return { ...response.data, page };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchGenres = createAsyncThunk(
    'movies/fetchGenres',
    async (_, { rejectWithValue }) => {
        try {
            const response = await movieService.getGenres();
            return response.data.genres;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    // Home
    trending: [],
    nowPlaying: [],
    topRated: [],
    upcoming: [],
    status: 'idle',
    error: null,
    // Movie Details
    selectedMovie: null,
    movieDetailsStatus: 'idle',
    movieDetailsError: null,
    // Discover / Browse
    genres: [],
    genresStatus: 'idle',
    genresError: null,
    discoverResults: [],
    discoverPage: 1,
    discoverTotalPages: 1,
    discoverStatus: 'idle',
    discoverError: null,
};

const moviesSlice = createSlice({
    name: 'movies',
    initialState,
    reducers: {
        clearSelectedMovie: (state) => {
            state.selectedMovie = null;
            state.movieDetailsStatus = 'idle';
            state.movieDetailsError = null;
        },
        clearDiscover: (state) => {
            state.discoverResults = [];
            state.discoverPage = 1;
            state.discoverTotalPages = 1;
            state.discoverStatus = 'idle';
            state.discoverError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // ── Home ──
            .addCase(fetchHomeMovies.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchHomeMovies.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.trending = action.payload.trending;
                state.nowPlaying = action.payload.nowPlaying;
                state.topRated = action.payload.topRated;
                state.upcoming = action.payload.upcoming;
            })
            .addCase(fetchHomeMovies.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // ── Movie Details ──
            .addCase(fetchMovieDetails.pending, (state) => {
                state.movieDetailsStatus = 'loading';
            })
            .addCase(fetchMovieDetails.fulfilled, (state, action) => {
                state.movieDetailsStatus = 'succeeded';
                state.selectedMovie = action.payload;
            })
            .addCase(fetchMovieDetails.rejected, (state, action) => {
                state.movieDetailsStatus = 'failed';
                state.movieDetailsError = action.payload;
            })
            // ── Genres ──
            .addCase(fetchGenres.pending, (state) => {
                state.genresStatus = 'loading';
            })
            .addCase(fetchGenres.fulfilled, (state, action) => {
                state.genresStatus = 'succeeded';
                state.genres = action.payload;
            })
            .addCase(fetchGenres.rejected, (state, action) => {
                state.genresStatus = 'failed';
                state.genresError = action.payload;
            })
            // ── Discover ──
            .addCase(fetchDiscoverMovies.pending, (state) => {
                state.discoverStatus = 'loading';
            })
            .addCase(fetchDiscoverMovies.fulfilled, (state, action) => {
                state.discoverStatus = 'succeeded';
                // If page 1, replace results; otherwise append
                if (action.payload.page === 1) {
                    state.discoverResults = action.payload.results;
                } else {
                    state.discoverResults = [
                        ...state.discoverResults,
                        ...action.payload.results,
                    ];
                }
                state.discoverPage = action.payload.page;
                state.discoverTotalPages = action.payload.total_pages;
            })
            .addCase(fetchDiscoverMovies.rejected, (state, action) => {
                state.discoverStatus = 'failed';
                state.discoverError = action.payload;
            });
    },
});

export const { clearSelectedMovie, clearDiscover } = moviesSlice.actions;
export default moviesSlice.reducer;
