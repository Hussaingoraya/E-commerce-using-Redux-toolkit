import { createAsyncThunk } from "@reduxjs/toolkit";
const baseUrl = 'https://fakestoreapi.com/products'

export const fetchProducts = createAsyncThunk(
    'products/fetchproducts',
    async () => {
        const response = await fetch(baseUrl)
        if (!response.ok) {
            throw new Error('Failed to fetch Products')
        }
        return await response.json()

    }


)

