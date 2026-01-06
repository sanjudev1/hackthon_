import { configureStore } from '@reduxjs/toolkit'
import RecipeSlice from "../swiggyproducts/recipe"
export const store = configureStore({
  reducer: {
    cart:RecipeSlice
  },
})