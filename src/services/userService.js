import { api } from "./api.js";
import { toUser } from "./mappers.js";

export const listUsers = async () =>
  (await api.get("/users")).data.users.map(toUser);

export const createUser = (body) => api.post("/users", body);

export const updateUser = (id, body) => api.patch(`/users/${id}`, body);

export const deleteUser = (id) => api.delete(`/users/${id}`);

export const updateMyProfile = async (body) =>
  (await api.patch("/users/me", body)).data.profile;
