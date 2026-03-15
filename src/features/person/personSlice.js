import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { personService } from './services/personService';

export const fetchPersonDetails = createAsyncThunk(
    'person/fetchPersonDetails',
    async (personId, { rejectWithValue }) => {
        try {
            const response = await personService.getPersonDetails(personId);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    details: null,
    status: 'idle',
    error: null,
};

const personSlice = createSlice({
    name: 'person',
    initialState,
    reducers: {
        clearPersonDetails: (state) => {
            state.details = null;
            state.status = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPersonDetails.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchPersonDetails.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.details = action.payload;
            })
            .addCase(fetchPersonDetails.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { clearPersonDetails } = personSlice.actions;
export default personSlice.reducer;
