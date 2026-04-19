import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../product/ProductSlice.jsx";

export const store = configureStore({
  reducer: {
    product: productReducer,
  },
});
