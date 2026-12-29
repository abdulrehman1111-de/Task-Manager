import { Avatar, Button, Dropdown } from "antd";
import { DeleteOutlined, EditOutlined, MoreOutlined } from "@ant-design/icons";
import TaskStatusTag from "./TaskStatusTag.jsx";

const GRID =
  "xl:grid xl:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,1.2fr)_108px_36px] xl:items-center xl:gap-3";

function RowActions({ task, onEdit, onDelete }) {
  const menu = {
    items: [
      { key: "edit", icon: <EditOutlined />, label: "Edit task" },
      { type: "divider" },
      {
        key: "delete",
        icon: <DeleteOutlined />,
        label: "Delete task",
        danger: true,
      },
    ],
    onClick: ({ key }) => (key === "edit" ? onEdit(task) : onDelete(task)),
  };

  return (
    <Dropdown menu={menu} trigger={["click"]} placement="bottomRight">
      <Button
        type="text"
        size="small"
        icon={<MoreOutlined />}
        aria-label={`Actions for ${task.title}`}
      />
    </Dropdown>
  );
}

function TasksTable({ tasks, allTasks, onEdit, onDelete }) {
  return (
    <>
      <div
        className={`hidden border-b border-line px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-3 ${GRID}`}
      >
        <span>Task</span>
        <span>Project</span>
        <span>Assignee</span>
        <span>Status</span>
        <span />
      </div>

      <ul className="m-0 list-none divide-y divide-line p-0">
        {tasks.map((task) => {
          const parent = task.parentTask
            ? allTasks.find((item) => item.id === task.parentTask)?.title
            : null;

          return (
            <li
              key={task.id}
              className={`px-4 py-3 transition-colors hover:bg-raised/40 ${GRID}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div
                    className="truncate text-[13px] font-medium text-ink"
                    title={task.title}
                  >
                    {task.title}
                  </div>
                  <div
                    className="truncate text-xs text-ink-3"
                    title={task.description}
                  >
                    {parent ? (
                      <span className="text-accent">
                        Subtask of {parent} ·{" "}
                      </span>
                    ) : null}
                    {task.description || "No description"}
                  </div>
                </div>
                <div className="xl:hidden">
                  <RowActions task={task} onEdit={onEdit} onDelete={onDelete} />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3 xl:contents">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="size-2 shrink-0 rounded-sm"
                    style={{ background: task.project.color }}
                  />
                  <span
                    className="truncate text-xs text-ink-2"
                    title={task.project.name}
                  >
                    {task.project.name}
                  </span>
                </div>

                <div className="flex min-w-0 items-center gap-2">
                  {task.assignedUser ? (
                    <>
                      <Avatar
                        size={24}
                        style={{
                          backgroundColor: task.assignedUser.color,
                          fontSize: 10,
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        {task.assignedUser.initials}
                      </Avatar>
                      <span className="truncate text-xs text-ink-2">
                        {task.assignedUser.name}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-ink-3">Unassigned</span>
                  )}
                </div>

                <TaskStatusTag status={task.status} />
              </div>

              <div className="hidden justify-end xl:flex">
                <RowActions task={task} onEdit={onEdit} onDelete={onDelete} />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default TasksTable;
