import { createSlice } from "@reduxjs/toolkit"
import reducer from "./Counterslice"
import React from "react"


const item = localStorage.getItem('items') !== null ? JSON.parse(localStorage.getItem('items')) : []
const temItem = localStorage.getItem('tempItem') !== null ? JSON.parse(localStorage.getItem('tempItem')) : []
const totalPrice = localStorage.getItem('totalPrice') !== null ? JSON.parse(localStorage.getItem('totalPrice')) : 0

const initialState={
    items:item, //current Item
    tempItem: temItem, // item that we have to edit
    totalPrice: totalPrice
}



const cartSlice = createSlice({
    
    name:'cart',
    initialState,

    reducers: {
         addToCart: (state,action) => {
            let exitingItem = state.items.find(item => item.id === action.payload.id)
            if(exitingItem) {
                exitingItem.quantity += 1
            } else {
                 state.items.push({...action.payload, 
                  quantity: 1,
                  unitPrice: action.payload.price// 👈 this is the original price from API
                  

                 })
            }
            // state.item.push({...action.payload})

            state.tempItem=[...state.items]
            state.totalPrice= state.items.reduce((sum, item) => sum + item.price * item.quantity,0)

            localStorage.setItem('items', JSON.stringify(state.items))
            localStorage.setItem('tempItem', JSON.stringify(state.tempItem))
            localStorage.setItem('totalPrice', JSON.stringify(state.totalPrice))
            


        },
          remToCart: (state,action) => {
        state.items =   state.items.filter(item => item.id !== action.payload.id)
          state.tempItem=[...state.items]
         state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity,0)

         localStorage.setItem('items', JSON.stringify(state.items))
         localStorage.setItem('tempItem', JSON.stringify(state.tempItem))
         localStorage.setItem('totalPrice', JSON.stringify(state.totalPrice)) 
        
    },

    tempcartItem: (state, action) => {

      let item =  state.tempItem.find(item => item.id === action.payload.id)
      let mainItem = state.items.find(item => item.id === action.payload.id)

        if(item && mainItem) {
           item.quantity = action.payload.quantity
            item.price = item.unitPrice * item.quantity

          mainItem.quantity = action.payload.quantity
          mainItem.price = mainItem.unitPrice * mainItem.quantity
           
           
        }
        
        state.totalPrice = state.items.reduce((sum, item) => sum + item.unitPrice * item.quantity,0)

          localStorage.setItem('items', JSON.stringify(state.items))
         localStorage.setItem('tempItem', JSON.stringify(state.tempItem))
         localStorage.setItem('totalPrice', JSON.stringify(state.totalPrice)) 


    }

    // addQuantity: (state, action) => {
    //     state.flat().forEach(element => {
    //         if(element.id === action.payload) {
    //             state.tempItem += 1
    //         }
    //     });
    // }
    },

  
})

export const {remToCart, addToCart, tempcartItem } = cartSlice.actions

export default cartSlice.reducer
