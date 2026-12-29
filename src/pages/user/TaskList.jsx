import { useState } from "react";
import { Link } from "react-router-dom";
import { Drawer } from "antd";
import TaskStatusTag from "../admin/tasks/TaskStatusTag.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

function TaskList({ tasks }) {
  const [selectedId, setSelectedId] = useState(null);
  const selected = tasks.find((task) => task.id === selectedId);

  if (!tasks.length) {
    return (
      <EmptyState
        title="No tasks found"
        description="Try a different search or filter."
      />
    );
  }

  return (
    <>
      <ul className="m-0 list-none divide-y divide-line p-0">
        {tasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              onClick={() => setSelectedId(task.id)}
              className="flex w-full cursor-pointer flex-col gap-2 border-0 bg-transparent px-4 py-3 text-left hover:bg-raised/40 md:flex-row md:items-center md:gap-4"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium text-ink">
                  {task.title}
                </span>
                <span className="block truncate text-xs text-ink-3">
                  {task.description}
                </span>
                <span className="block text-xs text-ink-2">
                  {task.project.name}
                </span>
              </span>

              <TaskStatusTag status={task.status} />
            </button>
          </li>
        ))}
      </ul>

      <Drawer
        title={selected?.title}
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        size="min(420px, 100vw)"
      >
        {selected && (
          <div className="space-y-4 text-[13px] text-ink-2">
            <p className="m-0">{selected.description || "No description."}</p>
            <p className="m-0">
              Project: <span className="text-ink">{selected.project.name}</span>
            </p>
            <p className="m-0">
              Assignee:{" "}
              <span className="text-ink">
                {selected.assignedUser?.name ?? "Unassigned"}
              </span>
            </p>
            <TaskStatusTag status={selected.status} />
            <Link
              to={`/user/tasks/${selected.id}`}
              className="block font-medium text-accent"
            >
              Open task
            </Link>
          </div>
        )}
      </Drawer>
    </>
  );
}

export default TaskList;
