import { createSlice } from '@reduxjs/toolkit';

// Helper to load from localStorage
const loadWatchlistFromStorage = () => {
    try {
        const serializedState = localStorage.getItem('cinevault_watchlist');
        if (serializedState === null) {
            return [];
        }
        return JSON.parse(serializedState);
    } catch (err) {
        console.error('Could not load watchlist from localStorage', err);
        return [];
    }
};

// Helper to save to localStorage
const saveWatchlistToStorage = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('cinevault_watchlist', serializedState);
    } catch (err) {
        console.error('Could not save watchlist to localStorage', err);
    }
};

const initialState = {
    items: loadWatchlistFromStorage(),
};

const watchlistSlice = createSlice({
    name: 'watchlist',
    initialState,
    reducers: {
        addToWatchlist: (state, action) => {
            const item = action.payload;
            // Check if already exists to prevent duplicates
            const exists = state.items.find(
                (i) => i.id === item.id && i.media_type === item.media_type
            );
            if (!exists) {
                // Ensure media_type is present as we rely on it
                state.items.unshift(item); // Add to beginning
                saveWatchlistToStorage(state.items);
            }
        },
        removeFromWatchlist: (state, action) => {
            const { id, media_type } = action.payload;
            state.items = state.items.filter(
                (item) => !(item.id === id && item.media_type === media_type)
            );
            saveWatchlistToStorage(state.items);
        },
    },
});

export const { addToWatchlist, removeFromWatchlist } = watchlistSlice.actions;

// Selectors
export const selectWatchlistItems = (state) => state.watchlist.items;
export const selectIsInWatchlist = (state, id, media_type) =>
    state.watchlist.items.some((item) => item.id === id && item.media_type === media_type);

export default watchlistSlice.reducer;
