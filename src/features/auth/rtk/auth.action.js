//We will create na action called register user action.
// this action will consume RegisterService - which will perform rest call to the backend
import { createAsyncThunk } from "@reduxjs/toolkit";

export const registerUserAction = createAsyncThunk(
  "auth/registerUserAction",
  async (formData, { dispathch, rejectWithValue }) => {},
);
