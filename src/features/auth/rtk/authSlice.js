//Authentication status, user details, token, error related to auth it should hold

const authState = {
  isAuthenticated: false,
  user: null,
  token: localStorage.getItem("token"),
  loading: true,
  error: null,
};

//Module is rfered as slice
const authSlice = createSlice({
  name: "auth",
  initialState: authState,
  reducers: {},
});
export default authSlice.reducer;
