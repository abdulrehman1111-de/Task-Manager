import axios from "axios";
import { getToken } from "./tokenStorage.js";

// API address comes from the .env.local file.
const baseURL = import.meta.env.VITE_API_BASE_URL;

// Create one Axios instance for all API requests.
export const api = axios.create({
  baseURL,
  timeout: 10000,
});

// The Redux store provides this function.
// This avoids importing the store into this file.
let unauthorizedHandler = () => {};

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

// Attach the saved token to requests.
api.interceptors.request.use((config) => {
  if (!baseURL) {
    throw new Error("VITE_API_BASE_URL is not set. See .env.example.");
  }

  const token = getToken();

  // Login does not require an existing token.
  if (token && !config.isLogin) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle API responses and errors.
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;
    const token = getToken();

    const isLoginRequest = error.config?.isLogin;
    const sentAuthorization = error.config?.headers?.Authorization;

    // Check whether this request used the currently saved token.
    const usesCurrentToken =
      token && sentAuthorization === `Bearer ${token}`;

    // Only log out when the current authenticated session has expired.
    if (status === 401 && !isLoginRequest && usesCurrentToken) {
      unauthorizedHandler();
    }

    // Read the error message returned by the backend.
    const serverMessage = error.response?.data?.message;

    if ([400, 404, 409, 429].includes(status) && serverMessage) {
      error.userMessage = serverMessage;
    } else if (status === 403) {
      error.userMessage = "You do not have permission to do that.";
    } else if (status >= 500) {
      error.userMessage = "The server had a problem. Please try again.";
    } else if (!error.response) {
      error.userMessage =
        "Cannot reach the server. Check your connection and try again.";
    } else {
      error.userMessage = "The request could not be completed.";
    }

    return Promise.reject(error);
  },
);