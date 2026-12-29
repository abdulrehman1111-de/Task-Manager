import { api } from "./api.js";

export async function loginRequest(email, password) {
  const { data } = await api.post(
    "/auth/login",
    { email, password },
    { isLogin: true },
  );
  return data.signedToken;
}

export async function fetchProfile() {
  const { data } = await api.get("/users/me");
  return data.profile;
}
