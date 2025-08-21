import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './../redux/Counterslice'
import cartReducer from './../redux/CartSlice'

const store = configureStore({
    reducer: {
         products: counterReducer,
         cart: cartReducer
         
    }
})

export default store