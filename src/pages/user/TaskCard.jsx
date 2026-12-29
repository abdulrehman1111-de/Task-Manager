import { Link } from "react-router-dom";
import { Button, Dropdown } from "antd";

function TaskCard({ task, statuses, onMove }) {
  return (
    <article
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", task.id)}
      className="cursor-grab space-y-2 rounded-lg border border-line bg-surface p-3"
    >
      <Link
        to={`/user/tasks/${task.id}`}
        className="block text-[13px] font-medium text-ink"
      >
        {task.title}
      </Link>

      <div className="text-xs text-ink-3">{task.project.name}</div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-ink-2">
          {task.assignedUser?.name ?? "Unassigned"}
        </span>

        <Dropdown
          trigger={["click"]}
          menu={{
            items: statuses.map((status) => ({
              key: status,
              label: status,
              disabled: status === task.status,
            })),
            onClick: ({ key }) => onMove(task, key),
          }}
        >
          <Button size="small">Move to</Button>
        </Dropdown>
      </div>
    </article>
  );
}

export default TaskCard;
