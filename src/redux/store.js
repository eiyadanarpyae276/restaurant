import { configureStore } from "@reduxjs/toolkit";
import customerSlice from "./slices/customerSlice";
import cartSlice from "./slices/cartSlice";

const store = configureStore({
  reducer: {
    customer: customerSlice,
    cart: cartSlice
  },

  devTools: process.env.NODE_ENV !== 'production', //Write this code to see data in redux store
});

export default store;