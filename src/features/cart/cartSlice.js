import { createSlice } from '@reduxjs/toolkit';
import { act } from 'react';

const initialState = {
    items: [],
    tempItems: []

}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload
            const existingItem = state.items.find((i) => i.id === item.id)
            if (existingItem) {
                existingItem.quantity += 1

            } else {
                state.items.push({ ...item, quantity: 1 })

            }
            state.tempItems = [...state.items];

        },
        removeItem: (state, action) => {
            const item = action.payload
            state.items = state.items.filter((i) => i.id !== item)
            state.tempItems = [...state.items]
        },
        increaseQuantity: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload)
            if (item) {
                item.quantity += 1

            }


        },
        decreaseQuantity: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload)
            if (item && item.quantity > 1) {
                item.quantity -= 1

            } else {
                state.items = state.items.filter((i) => i.id !== action.payload)

            }

        },
        clearCart: (state) => {
            state.items = []
        }
    }

})
export const { addToCart, removeItem, increaseQuantity, decreaseQuantity ,clearCart } = cartSlice.actions;
export default cartSlice.reducer

