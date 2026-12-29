import { api } from "./api.js";
import { toTask } from "./mappers.js";

// The original backend returns tasks and subtasks for each project.
export async function listTasks(projects = [], users = []) {
  if (!projects.length) return [];

  const responses = await Promise.all(
    projects.map((project) => api.get(`/projects/${project.id}/tasks`)),
  );

  return responses.flatMap(({ data }) =>
    (data.data ?? []).map((task) => toTask(task, users)),
  );
}

const pathFor = (task) =>
  task.parentTask
    ? `/projects/tasks/subtasks/${task.id}`
    : `/projects/tasks/${task.id}`;

export const createTask = (projectId, body) =>
  api.post(`/projects/${projectId}/tasks`, body);

export const createSubtask = (parentId, body) =>
  api.post(`/projects/tasks/${parentId}/subtasks`, body);

export const updateTask = (task, body) => api.patch(pathFor(task), body);

export const deleteTask = (task) => api.delete(pathFor(task));
