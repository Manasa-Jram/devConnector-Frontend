import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "../features/auth/rtk/authSlice";

const store = configureStore({
  reducer: { authReducer },
});

export default store;
