import { colorFor, initialsOf } from "../utils/format.js";

// MongoDB IDs can arrive as strings, ObjectIds or populated documents.
function getId(value) {
  if (value == null) return null;
  if (typeof value !== "object") return String(value);

  if (typeof value.toHexString === "function") {
    return value.toHexString();
  }

  return getId(value._id ?? value.id);
}

export function toPerson(raw, users = []) {
  const id = getId(raw);
  if (!id) return null;

  const knownUser = users.find((user) => user.id === id);
  const name = raw?.name ?? knownUser?.name ?? "Team member";

  return {
    id,
    name,
    initials: initialsOf(name),
    color: colorFor(id),
  };
}

export function toUser(raw) {
  return {
    ...toPerson(raw),
    email: raw.email,
    role: raw.role,
    createdAt: raw.createdAt,
  };
}

export function toProject(raw, users = []) {
  const id = getId(raw._id);

  return {
    id,
    name: raw.title,
    description: raw.description ?? "",
    color: colorFor(id),
    team: (raw.assignedUsers ?? [])
      .map((person) => toPerson(person, users))
      .filter(Boolean),
  };
}

export function toTask(raw, users = []) {
  return {
    id: getId(raw._id),
    title: raw.title,
    description: raw.description ?? "",
    projectId: getId(raw.project),
    assignedUser: toPerson(raw.assignedUser, users),
    status: raw.status ?? "Pending",
    parentTask: getId(raw.parentTask),
    updatedAt: raw.updatedAt,
  };
}

export function toComment(raw, users = []) {
  return {
    id: getId(raw._id),
    parentId: getId(raw.parentComment),
    author: toPerson(raw.author, users),
    text: raw.content,
    createdAt: raw.createdAt,
  };
}

// Convert form field names into the names expected by the backend.
export function fromProjectForm(values) {
  return {
    title: values.name,
    description: values.description ?? "",
    assignedUsers: values.members ?? [],
  };
}

export function fromTaskForm(values) {
  return {
    title: values.title,
    description: values.description ?? "",
    status: values.status ?? "Pending",
    assignedUser: values.assignedUser ?? null,
  };
}
