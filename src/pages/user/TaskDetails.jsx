import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Select } from "antd";
import PageHeader from "../../components/layout/PageHeader.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import TaskStatusTag from "../admin/tasks/TaskStatusTag.jsx";
import Subtasks from "./Subtasks.jsx";
import Comments from "./Comments.jsx";
import {
  useSetStatus,
  useWorkspace,
} from "../../features/workspace/useWorkspace.js";
import { taskStatusOptions } from "../../utils/options.js";

function TaskDetails() {
  const { taskId } = useParams();
  const myId = useSelector((state) => state.auth.user._id);
  const { tasks } = useWorkspace();
  const setStatus = useSetStatus();
  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <EmptyState
        title="Task not found"
        description="It may be deleted or outside your projects."
        action={<Link to="/user/tasks">Back to My Tasks</Link>}
      />
    );
  }

  const { project } = task;
  const parent = task.parentTask
    ? tasks.find((item) => item.id === task.parentTask)
    : null;

  const canChangeStatus =
    Boolean(task.parentTask) || task.assignedUser?.id === myId;

  return (
    <>
      <PageHeader
        title={task.title}
        breadcrumbs={["Workspace", "My Tasks", "Task"]}
        actions={
          <Link to="/user/tasks" className="text-accent">
            Back to My Tasks
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-4">
          <SectionCard title="Description">
            {parent && (
              <p className="m-0 mb-2 text-xs text-ink-3">
                Subtask of{" "}
                <Link to={`/user/tasks/${parent.id}`} className="text-accent">
                  {parent.title}
                </Link>
              </p>
            )}
            <p className="m-0 text-[13px] break-words whitespace-pre-wrap text-ink-2">
              {task.description || "No description."}
            </p>
          </SectionCard>

          {!task.parentTask && (
            <Subtasks key={`subtasks-${task.id}`} parent={task} />
          )}
          <Comments key={`comments-${task.id}`} taskId={task.id} />
        </div>

        <div className="space-y-4">
          <SectionCard title="Details">
            <dl className="m-0 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-xs text-ink-3">Status</dt>
                <dd className="m-0">
                  {canChangeStatus ? (
                    <Select
                      variant="filled"
                      className="w-36"
                      value={task.status}
                      options={taskStatusOptions}
                      onChange={(value) => setStatus(task, value)}
                      aria-label="Task status"
                    />
                  ) : (
                    <TaskStatusTag status={task.status} />
                  )}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-xs text-ink-3">Assignee</dt>
                <dd className="m-0 text-[13px] text-ink">
                  {task.assignedUser?.name ?? "Unassigned"}
                </dd>
              </div>
            </dl>
          </SectionCard>

          <SectionCard title="Project">
            <div className="text-[13px] font-medium text-ink">
              {project.name}
            </div>
            <p className="m-0 mt-1 text-xs text-ink-2">
              {project.description || "No description."}
            </p>
          </SectionCard>
        </div>
      </div>
    </>
  );
}

export default TaskDetails;
