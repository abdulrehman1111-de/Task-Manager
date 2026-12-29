// Name used to store the authentication token in sessionStorage.
const TOKEN_KEY = "taskManagerToken";

// Get the saved authentication token.
export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

// Save the authentication token.
export function setToken(token) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

// Remove the authentication token.
export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}