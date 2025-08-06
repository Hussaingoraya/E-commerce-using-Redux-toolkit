import { createSlice } from '@reduxjs/toolkit';
import { fetchProducts } from '../products/productsApi';

const initialState = {
    items: [],
    status: 'idle',
    error: null,
}

const productsSlice = createSlice({
    name: 'Products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = 'loading'

        })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'Failed'
                state.error = action.error.message
            })


    }
})
export default productsSlice.reducer
