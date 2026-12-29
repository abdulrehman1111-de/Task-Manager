import { useSelector } from "react-redux";
import { useWorkspace } from "./useWorkspace.js";

export function useMyTasks() {
  const myId = useSelector((state) => String(state.auth.user._id));
  const { tasks } = useWorkspace();

  return tasks.filter(
    (task) => task.assignedUser?.id === myId && !task.parentTask,
  );
}
