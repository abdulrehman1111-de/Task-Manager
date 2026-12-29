import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProfile, loginRequest } from "../../services/authService.js";
import { clearToken, getToken, setToken } from "../../services/tokenStorage.js";
import { ROLE_HOME } from "./roles.js";

// status: 'checking' | 'guest' | 'authenticated' | 'unreachable'
const signedOutState = {
  user: null,
  status: "guest",
  loading: false,
  error: null,
};
const initialState = {
  ...signedOutState,
  status: getToken() ? "checking" : "guest",
};

// Verify the saved token by asking the backend for the current user's profile.
async function loadProfile(rejectWithValue) {
  const token = getToken();

  try {
    const user = await fetchProfile();

    // Ignore this response if the user signed out or changed accounts while it loaded.
    if (getToken() !== token) return rejectWithValue({ stale: true });
    if (!Object.hasOwn(ROLE_HOME, user?.role)) {
      clearToken();
      return rejectWithValue({
        status: "guest",
        error: "This account has no recognised role.",
      });
    }
    return user;
  } catch (error) {
    if (getToken() !== token) return rejectWithValue({ stale: true });
    // Invalid credentials clear the saved token. A network/server error keeps it
    // so the user can retry session verification without signing in again.
    if ([401, 403, 404].includes(error.response?.status)) {
      clearToken();
      return rejectWithValue({
        status: "guest",
        error: "Your session is no longer valid. Please sign in again.",
      });
    }
    return rejectWithValue({
      status: "unreachable",
      error: error.userMessage ?? error.message,
    });
  }
}

export const restoreSession = createAsyncThunk(
  "auth/restore",
  (_, { rejectWithValue }) => loadProfile(rejectWithValue),
);

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const token = await loginRequest(email, password);
      if (!token)
        return rejectWithValue({
          status: "guest",
          error: "The server sent an unexpected response.",
        });
      setToken(token);
    } catch (error) {
      const status = error.response?.status;
      const message =
        status === 400 || status === 401
          ? "Incorrect email or password."
          : (error.userMessage ?? error.message);
      return rejectWithValue({ status: "guest", error: message });
    }
    return loadProfile(rejectWithValue);
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signedOut: (state, action) => ({
      ...signedOutState,
      error: action.payload ?? null,
    }),
    profileUpdated: (state, action) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Both login and session restoration finish with the same authenticated state.
    const succeeded = (state, action) => ({
      ...signedOutState,
      status: "authenticated",
      user: action.payload,
    });
    const failed = (state, action) => {
      // A stale request must not replace the state of a newer session.
      if (!action.payload || action.payload.stale) return;
      state.loading = false;
      state.status = action.payload.status;
      state.error = action.payload.error;
    };

    builder
      .addCase(restoreSession.pending, (state) => {
        state.status = "checking";
        state.error = null;
      })
      .addCase(restoreSession.fulfilled, succeeded)
      .addCase(restoreSession.rejected, failed)
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, succeeded)
      .addCase(login.rejected, failed);
  },
});

const { signedOut } = authSlice.actions;
export const { profileUpdated } = authSlice.actions;

// Client-side only: the backend cannot revoke a token.
export const logout = (message) => (dispatch) => {
  clearToken();
  dispatch(signedOut(typeof message === "string" ? message : null));
};

export default authSlice.reducer;
