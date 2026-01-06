

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  recipes:[],
}

export const RecipeSlice = createSlice({
  name: 'recipe',
  initialState,
  reducers: {
    increment: (state,action) => {
        let product=action.payload
        let existingItem=state.recipes.find(e=>e.id==product.id)
        if(existingItem){
          existingItem.quantity+=1
        }else{
            state.recipes.push({...product,quantity:1})
        }
    //  state.recipes.push(product)
    },
    decrement: (state,action) => {
      let product=action.payload
        let existingItem=state.recipes.find(e=>e.id==product.id)
        if(existingItem.quantity>1){
          existingItem.quantity-=1
        }else{
            let filterData=state.recipes.filter(e=>e.id!=product.id)
            state.recipes=filterData
        }
    },
   
  },
})

export const { increment, decrement } = RecipeSlice.actions

export default RecipeSlice.reducer