import { combineReducers, configureStore } from '@reduxjs/toolkit'
import authReducer, { logout } from '../features/auth/authSlice.js'
import workspaceReducer from '../features/workspace/workspaceSlice.js'
import { setUnauthorizedHandler } from '../services/api.js'

const appReducer = combineReducers({ auth: authReducer, workspace: workspaceReducer })

// Signing out discards every cached record, so the next account starts empty.
const rootReducer = (state, action) =>
  appReducer(action.type === 'auth/signedOut' ? { auth: state.auth } : state, action)

export const store = configureStore({ reducer: rootReducer })

setUnauthorizedHandler(() => store.dispatch(logout('Your session has expired. Please sign in again.')))
