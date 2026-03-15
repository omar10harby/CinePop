import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchService } from './services/searchService';

export const fetchSearchResults = createAsyncThunk(
    'search/fetchSearchResults',
    async ({ query, page }, { rejectWithValue }) => {
        try {
            const response = await searchService.searchMulti({ query, page });
            return {
                results: response.data.results,
                page: response.data.page,
                totalPages: response.data.total_pages,
            };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    query: '',
    results: [],
    page: 1,
    totalPages: 1,
    status: 'idle',
    error: null,
    filter: 'all', // 'all', 'movie', 'tv', 'person'
};

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setQuery: (state, action) => {
            state.query = action.payload;
            // Reset pagination when query changes
            state.page = 1;
            state.results = [];
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        clearSearch: (state) => {
            state.query = '';
            state.results = [];
            state.page = 1;
            state.totalPages = 1;
            state.status = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSearchResults.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchSearchResults.fulfilled, (state, action) => {
                state.status = 'succeeded';
                if (action.payload.page === 1) {
                    state.results = action.payload.results;
                } else {
                    // Append for pagination, filtering out duplicates just in case
                    const existingIds = new Set(state.results.map(r => r.id + '-' + r.media_type));
                    const newUniqueResults = action.payload.results.filter(
                        r => !existingIds.has(r.id + '-' + r.media_type)
                    );
                    state.results = [...state.results, ...newUniqueResults];
                }
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(fetchSearchResults.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { setQuery, setFilter, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
