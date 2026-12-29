import SectionCard from "../../../components/common/SectionCard.jsx";
import EmptyState from "../../../components/common/EmptyState.jsx";
import TaskStatusTag from "../tasks/TaskStatusTag.jsx";
import { formatDateTime } from "../../../utils/format.js";

// The backend keeps no activity history, so this shows the latest changed tasks.
function RecentTasks({ tasks }) {
  const latest = [...tasks]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);

  return (
    <SectionCard
      title="Recently updated tasks"
      bodyClassName="p-0"
      className="h-full"
    >
      {!latest.length && <EmptyState title="No tasks yet" />}
      <ul className="m-0 list-none divide-y divide-line p-0">
        {latest.map((task) => (
          <li key={task.id} className="px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[13px] font-medium text-ink">
                {task.title}
              </span>
              <TaskStatusTag status={task.status} />
            </div>
            <div className="mt-1 flex justify-between gap-2 text-xs text-ink-3">
              <span className="truncate">{task.project.name}</span>
              <span className="shrink-0">{formatDateTime(task.updatedAt)}</span>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

export default RecentTasks;
