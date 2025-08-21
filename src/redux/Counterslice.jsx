import {  createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const responce = await axios.get('https://fakestoreapi.com/products')
    return responce.data
}

)

const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        count:0,
        items: [],
        status: 'idl'
    },
    reducers:  {
        increment: (state) => {
            state.count += 1
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = 'Loading'
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = 'success'
            state.items = action.payload
        })
        .addCase(fetchProducts.rejected, (state, action) => {
            state.status = 'Error'
        })
    }
})

export const {increment} = counterSlice.actions
export default counterSlice.reducer