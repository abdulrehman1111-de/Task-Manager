import { api } from "./api.js";
import { toComment } from "./mappers.js";

export const listComments = async (taskId, users = []) =>
  (await api.get(`/projects/tasks/${taskId}/comments`)).data.data.map(
    (comment) => toComment(comment, users),
  );

export const createComment = (taskId, content, parentComment) =>
  api.post(`/projects/tasks/${taskId}/comments`, { content, parentComment });

export const updateComment = (id, content) =>
  api.patch(`/projects/tasks/comments/${id}`, { content });

export const deleteComment = (id) =>
  api.delete(`/projects/tasks/comments/${id}`);
