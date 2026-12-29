import axios from "axios";
import { getToken } from "./tokenStorage.js";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({ baseURL, timeout: 10000 });

// The store registers this callback so this file does not import the store.
let onUnauthorized = () => {};
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

api.interceptors.request.use((config) => {
  if (!baseURL)
    throw new Error("VITE_API_BASE_URL is not set. See .env.example.");

  const token = getToken();

  // The login request is public. Every other request uses the saved token.
  if (token && !config.isLogin) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const sent = error.config?.headers?.Authorization;
    const token = getToken();

    // Do not sign out for a failed login or for an old request from a previous account.
    if (
      status === 401 &&
      !error.config?.isLogin &&
      token &&
      sent === `Bearer ${token}`
    ) {
      onUnauthorized();
    }

    // Show useful messages for common API errors instead of raw Axios details.
    const serverMessage = [400, 404, 409, 429].includes(status)
      ? error.response.data?.message
      : null;

    if (serverMessage) error.userMessage = serverMessage;
    else if (status === 403)
      error.userMessage = "You do not have permission to do that.";
    else if (status >= 500)
      error.userMessage = "The server had a problem. Please try again.";
    else if (!error.response)
      error.userMessage =
        "Cannot reach the server. Check your connection and try again.";
    else error.userMessage = "The request could not be completed.";

    return Promise.reject(error);
  },
);
