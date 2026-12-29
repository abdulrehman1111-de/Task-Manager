import { api } from "./api.js";
import { toProject } from "./mappers.js";

export async function listProjects(role, users = []) {
  const path = role === "Admin" ? "/projects" : "/projects/assignedProjects";
  const { data } = await api.get(path);

  return (data.data ?? []).map((project) => toProject(project, users));
}

export const createProject = (body) => api.post("/projects", body);
export const updateProject = (id, body) => api.patch(`/projects/${id}`, body);
export const deleteProject = (id) => api.delete(`/projects/${id}`);
