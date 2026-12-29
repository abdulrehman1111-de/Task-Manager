import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { listProjects } from '../../services/projectService.js'
import { listTasks } from '../../services/taskService.js'
import { listUsers } from '../../services/userService.js'

export const loadWorkspace = createAsyncThunk(
  'workspace/load',
  async (role, { getState, rejectWithValue }) => {
    try {
      const account = getState().auth.user

      const users = role === 'Admin'
        ? await listUsers()
        : account
          ? [{
              id: String(account._id),
              name: account.name,
              email: account.email,
              role: account.role,
            }]
          : []

      const projects = await listProjects(role, users)
      const tasks = await listTasks(projects, users)

      return { projects, tasks, users }
    } catch (error) {
      return rejectWithValue(error.userMessage ?? error.message)
    }
  },
)

const initialState = {
  projects: [],
  tasks: [],
  users: [],
  loaded: false,
  error: null,
  requestId: null,
}

const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    statusChanged: (state, { payload }) => {
      const task = state.tasks.find((item) => item.id === payload.id)
      if (task) task.status = payload.status
    },
  },
  extraReducers: (builder) => {
    const isLatest = (state, action) =>
      state.requestId === action.meta.requestId

    builder
      .addCase(loadWorkspace.pending, (state, action) => {
        state.requestId = action.meta.requestId
        state.error = null
      })
      .addCase(loadWorkspace.fulfilled, (state, action) => {
        if (isLatest(state, action)) {
          Object.assign(state, action.payload, {
            loaded: true,
            error: null,
          })
        }
      })
      .addCase(loadWorkspace.rejected, (state, action) => {
        if (isLatest(state, action)) {
          state.error = action.payload
        }
      })
  },
})

export const { statusChanged } = workspaceSlice.actions
export default workspaceSlice.reducer
