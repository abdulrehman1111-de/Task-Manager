import { useCallback, useMemo } from 'react'
import { App } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { loadWorkspace, statusChanged } from './workspaceSlice.js'
import { updateTask } from '../../services/taskService.js'

const UNKNOWN_PROJECT = { id: null, name: 'Unknown project', color: '#6e6e7e', team: [], description: '', status: 'todo' }

// Workspace data with each task's project attached.
export function useWorkspace() {
  const { projects, tasks, users } = useSelector((state) => state.workspace)

  return useMemo(() => {
    const byId = new Map(projects.map((p) => [p.id, p]))
    return { projects, users, tasks: tasks.map((t) => ({ ...t, project: byId.get(t.projectId) ?? UNKNOWN_PROJECT })) }
  }, [projects, tasks, users])
}

// Runs a change against the API, reports the result, then reloads.
// Resolves to true on success so forms know whether to close.
export function useAction() {
  const dispatch = useDispatch()
  const role = useSelector((state) => state.auth.user?.role)
  const { message } = App.useApp()

  return useCallback(
    async (request, successText) => {
      try {
        await request()
        if (successText) message.success(successText)
        return true
      } catch (error) {
        message.error(error.userMessage ?? error.message)
        return false
      } finally {
        await dispatch(loadWorkspace(role))
      }
    },
    [dispatch, role, message],
  )
}

export function useSetStatus() {
  const dispatch = useDispatch()
  const action = useAction()

  return (task, status) => {
    if (!task || task.status === status) return
    dispatch(statusChanged({ id: task.id, status }))
    action(() => updateTask(task, { status }))
  }
}
