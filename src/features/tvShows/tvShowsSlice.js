import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { tvService } from './services/tvService';

// ── Home TV ──
export const fetchHomeTv = createAsyncThunk(
    'tvShows/fetchHomeTv',
    async (_, { rejectWithValue }) => {
        try {
            const [trending, airingToday, topRated, popular] = await Promise.all([
                tvService.getTrending(),
                tvService.getAiringToday(),
                tvService.getTopRated(),
                tvService.getPopular(),
            ]);
            return {
                trending: trending.data.results,
                airingToday: airingToday.data.results,
                topRated: topRated.data.results,
                popular: popular.data.results,
            };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// ── TV Details ──
export const fetchTvDetails = createAsyncThunk(
    'tvShows/fetchTvDetails',
    async (tvId, { rejectWithValue }) => {
        try {
            const response = await tvService.getTvDetails(tvId);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// ── Discover / Browse TV ──
export const fetchDiscoverTv = createAsyncThunk(
    'tvShows/fetchDiscoverTv',
    async ({ genreId, sortBy, page }, { rejectWithValue }) => {
        try {
            const response = await tvService.discoverTv({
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

export const fetchTvGenres = createAsyncThunk(
    'tvShows/fetchTvGenres',
    async (_, { rejectWithValue }) => {
        try {
            const response = await tvService.getGenres();
            return response.data.genres;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    // Home
    trending: [],
    airingToday: [],
    topRated: [],
    popular: [],
    homeStatus: 'idle',
    homeError: null,
    // Details
    selectedShow: null,
    detailsStatus: 'idle',
    detailsError: null,
    // Discover / Browse
    genres: [],
    discoverResults: [],
    discoverPage: 1,
    discoverTotalPages: 1,
    discoverStatus: 'idle',
    discoverError: null,
};

const tvShowsSlice = createSlice({
    name: 'tvShows',
    initialState,
    reducers: {
        clearSelectedShow: (state) => {
            state.selectedShow = null;
            state.detailsStatus = 'idle';
            state.detailsError = null;
        },
        clearTvDiscover: (state) => {
            state.discoverResults = [];
            state.discoverPage = 1;
            state.discoverTotalPages = 1;
            state.discoverStatus = 'idle';
            state.discoverError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // ── Home TV ──
            .addCase(fetchHomeTv.pending, (state) => {
                state.homeStatus = 'loading';
            })
            .addCase(fetchHomeTv.fulfilled, (state, action) => {
                state.homeStatus = 'succeeded';
                state.trending = action.payload.trending;
                state.airingToday = action.payload.airingToday;
                state.topRated = action.payload.topRated;
                state.popular = action.payload.popular;
            })
            .addCase(fetchHomeTv.rejected, (state, action) => {
                state.homeStatus = 'failed';
                state.homeError = action.payload;
            })
            // ── TV Details ──
            .addCase(fetchTvDetails.pending, (state) => {
                state.detailsStatus = 'loading';
            })
            .addCase(fetchTvDetails.fulfilled, (state, action) => {
                state.detailsStatus = 'succeeded';
                state.selectedShow = action.payload;
            })
            .addCase(fetchTvDetails.rejected, (state, action) => {
                state.detailsStatus = 'failed';
                state.detailsError = action.payload;
            })
            // ── TV Genres ──
            .addCase(fetchTvGenres.fulfilled, (state, action) => {
                state.genres = action.payload;
            })
            // ── Discover TV ──
            .addCase(fetchDiscoverTv.pending, (state) => {
                state.discoverStatus = 'loading';
            })
            .addCase(fetchDiscoverTv.fulfilled, (state, action) => {
                state.discoverStatus = 'succeeded';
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
            .addCase(fetchDiscoverTv.rejected, (state, action) => {
                state.discoverStatus = 'failed';
                state.discoverError = action.payload;
            });
    },
});

export const { clearSelectedShow, clearTvDiscover } = tvShowsSlice.actions;
export default tvShowsSlice.reducer;
