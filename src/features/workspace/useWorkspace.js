import { useCallback, useMemo } from "react";
import { App } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { loadWorkspace, statusChanged } from "./workspaceSlice.js";
import { updateTask } from "../../services/taskService.js";

const UNKNOWN_PROJECT = {
  id: null,
  name: "Unknown project",
  color: "#6e6e7e",
  team: [],
  description: "",
};

// Return the workspace with each task's project attached.
export function useWorkspace() {
  const { projects, tasks, users } = useSelector((state) => state.workspace);

  return useMemo(() => {
    const projectsById = new Map(
      projects.map((project) => [project.id, project]),
    );
    const tasksWithProjects = tasks.map((task) => ({
      ...task,
      project: projectsById.get(task.projectId) ?? UNKNOWN_PROJECT,
    }));

    return { projects, users, tasks: tasksWithProjects };
  }, [projects, tasks, users]);
}

// Run an API request, show a message and then reload the workspace.
export function useAction() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.user?.role);
  const { message } = App.useApp();

  return useCallback(
    async (request, successText) => {
      try {
        await request();
        if (successText) message.success(successText);
        return true;
      } catch (error) {
        message.error(error.userMessage ?? error.message);
        return false;
      } finally {
        await dispatch(loadWorkspace(role));
      }
    },
    [dispatch, role, message],
  );
}

// Update a task's status immediately, then save it to the backend.
export function useSetStatus() {
  const dispatch = useDispatch();
  const runAction = useAction();

  return (task, status) => {
    if (!task || task.status === status) return;

    dispatch(statusChanged({ id: task.id, status }));
    runAction(() => updateTask(task, { status }));
  };
}
