import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer, { logout } from "../features/auth/authSlice.js";
import workspaceReducer from "../features/workspace/workspaceSlice.js";
import { setUnauthorizedHandler } from "../services/api.js";

const appReducer = combineReducers({
  auth: authReducer,
  workspace: workspaceReducer,
});

// Clear cached workspace data whenever the user signs out.
function rootReducer(state, action) {
  if (action.type === "auth/signedOut" && state) {
    state = { auth: state.auth };
  }

  return appReducer(state, action);
}

export const store = configureStore({ reducer: rootReducer });

// Keep API errors from importing the store directly (that would create a circular import).
setUnauthorizedHandler(() => {
  store.dispatch(logout("Your session has expired. Please sign in again."));
});
