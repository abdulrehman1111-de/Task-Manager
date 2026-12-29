import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { fetchProfile, loginRequest } from "../../services/authService.js";
import {
  clearToken,
  getToken,
  setToken,
} from "../../services/tokenStorage.js";

import { ROLE_HOME } from "./roles.js";

// Default state when nobody is signed in.
const signedOutState = {
  user: null,
  status: "guest",
  loading: false,
  error: null,
};

// Check whether a saved session needs verification.
const initialState = {
  ...signedOutState,
  status: getToken() ? "checking" : "guest",
};

// Load the current user's profile from the backend.
async function loadUserProfile(rejectWithValue) {
  const savedToken = getToken();

  try {
    const user = await fetchProfile();

    // Ignore the response if the saved token has changed.
    if (getToken() !== savedToken) {
      return rejectWithValue({ stale: true });
    }

    // Make sure the account has a recognised role.
    const validRole = Object.hasOwn(ROLE_HOME, user?.role);

    if (!validRole) {
      clearToken();

      return rejectWithValue({
        status: "guest",
        error: "This account has no recognised role.",
      });
    }

    return user;
  } catch (error) {
    // Ignore errors from an older account session.
    if (getToken() !== savedToken) {
      return rejectWithValue({ stale: true });
    }

    const status = error.response?.status;

    // Remove tokens that are no longer valid.
    if ([401, 403, 404].includes(status)) {
      clearToken();

      return rejectWithValue({
        status: "guest",
        error: "Your session is no longer valid. Please sign in again.",
      });
    }

    // Keep the token when the server is temporarily unreachable.
    return rejectWithValue({
      status: "unreachable",
      error: error.userMessage ?? error.message,
    });
  }
}

// Restore a previously saved login session.
export const restoreSession = createAsyncThunk(
  "auth/restore",
  (_, { rejectWithValue }) => loadUserProfile(rejectWithValue),
);

// Sign in and load the user's profile.
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const token = await loginRequest(email, password);

      if (!token) {
        return rejectWithValue({
          status: "guest",
          error: "The server sent an unexpected response.",
        });
      }

      setToken(token);
    } catch (error) {
      const status = error.response?.status;

      const message =
        status === 400 || status === 401
          ? "Incorrect email or password."
          : (error.userMessage ?? error.message);

      return rejectWithValue({
        status: "guest",
        error: message,
      });
    }

    return loadUserProfile(rejectWithValue);
  },
);

// Create the authentication Redux slice.
const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Clear the account and return to the signed-out state.
    signedOut: (state, action) => ({
      ...signedOutState,
      error: action.payload ?? null,
    }),

    // Update the current user's profile.
    profileUpdated: (state, action) => {
      state.user = action.payload;
    },
  },

  extraReducers: (builder) => {
    // Save the successfully authenticated user.
    const loginSucceeded = (state, action) => ({
      ...signedOutState,
      status: "authenticated",
      user: action.payload,
    });

    // Handle failed login or session restoration.
    const loginFailed = (state, action) => {
      // Do not let an old request change the current session.
      if (!action.payload || action.payload.stale) {
        return;
      }

      state.loading = false;
      state.status = action.payload.status;
      state.error = action.payload.error;
    };

    builder
      // Session restoration
      .addCase(restoreSession.pending, (state) => {
        state.status = "checking";
        state.error = null;
      })
      .addCase(restoreSession.fulfilled, loginSucceeded)
      .addCase(restoreSession.rejected, loginFailed)

      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, loginSucceeded)
      .addCase(login.rejected, loginFailed);
  },
});

// Export Redux actions.
const { signedOut } = authSlice.actions;

export const { profileUpdated } = authSlice.actions;

// Log out and remove the saved authentication token.
export const logout = (message) => (dispatch) => {
  clearToken();

  dispatch(
    signedOut(typeof message === "string" ? message : null),
  );
};

export default authSlice.reducer;