import { configureStore } from "@reduxjs/toolkit";
import AdminSlice from './Reducer/Login';
import productSlice from './Reducer/Product';

export const store = configureStore({
  reducer : {
    admin : AdminSlice,
    product : productSlice
  }
})