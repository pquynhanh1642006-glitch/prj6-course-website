import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

const initialState = {
  user: null,
  token: null,
  status: "idle",
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        return thunkAPI.rejectWithValue(
          data.message || "Login failed.",
        );
      }

      if (!data.user || !data.token) {
        return thunkAPI.rejectWithValue(
          "Login response is invalid.",
        );
      }

      return data;
    } catch {
      return thunkAPI.rejectWithValue(
        "Cannot connect to the login server.",
      );
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
    },

    clearAuthError: (state) => {
      state.error = null;

      if (state.status === "failed") {
        state.status = "idle";
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = "authenticated";
        state.error = null;
      })

      .addCase(login.rejected, (state, action) => {
        state.user = null;
        state.token = null;
        state.status = "failed";
        state.error =
          action.payload ||
          action.error.message ||
          "Login failed.";
      });
  },
});

export const {
  logout,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;