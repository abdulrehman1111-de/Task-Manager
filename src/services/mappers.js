import { colorFor, initialsOf } from '../utils/format.js'

const getId = (value) => {
  if (value == null) return null

  if (typeof value === 'object') {
    if (typeof value.toHexString === 'function') {
      return value.toHexString()
    }

    if (value._id != null) {
      return getId(value._id)
    }

    if (typeof value.id === 'string') {
      return value.id
    }

    return null
  }

  return String(value)
}

export const toPerson = (raw, users = []) => {
  const id = getId(raw)
  if (!id) return null

  const knownUser = users.find((user) => user.id === id)
  const name = raw?.name ?? knownUser?.name ?? 'Team member'

  return {
    id,
    name,
    initials: initialsOf(name),
    color: colorFor(id),
  }
}

export const toUser = (raw) => ({
  ...toPerson(raw),
  email: raw.email,
  role: raw.role,
  createdAt: raw.createdAt,
})

export const toProject = (raw, users = []) => ({
  id: getId(raw._id),
  name: raw.title,
  description: raw.description ?? '',
  color: colorFor(getId(raw._id)),
  team: (raw.assignedUsers ?? [])
    .map((person) => toPerson(person, users))
    .filter(Boolean),
})

export const toTask = (raw, users = []) => ({
  id: getId(raw._id),
  title: raw.title,
  description: raw.description ?? '',
  projectId: getId(raw.project),
  assignedUser: toPerson(raw.assignedUser, users),
  status: raw.status ?? 'Pending',
  parentTask: getId(raw.parentTask),
  updatedAt: raw.updatedAt,
})

export const toComment = (raw, users = []) => ({
  id: getId(raw._id),
  parentId: getId(raw.parentComment),
  author: toPerson(raw.author, users),
  text: raw.content,
  createdAt: raw.createdAt,
  deleted: Boolean(raw.deletedAt),
})

export const fromProjectForm = (values) => ({
  title: values.name,
  description: values.description ?? '',
  assignedUsers: values.members ?? [],
})

export const fromTaskForm = (values) => ({
  title: values.title,
  description: values.description ?? '',
  status: values.status ?? 'Pending',
  assignedUser: values.assignedUser ?? null,
})
