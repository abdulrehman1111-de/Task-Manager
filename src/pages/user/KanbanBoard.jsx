import { useState } from "react";
import { Select } from "antd";
import PageHeader from "../../components/layout/PageHeader.jsx";
import TaskStatusTag from "../admin/tasks/TaskStatusTag.jsx";
import TaskCard from "./TaskCard.jsx";
import { useSetStatus } from "../../features/workspace/useWorkspace.js";
import { useMyTasks } from "../../features/workspace/useMyTasks.js";
import { TASK_STATUSES, toOptions, withAll } from "../../utils/options.js";

function KanbanBoard() {
  const myTasks = useMyTasks();
  const setStatus = useSetStatus();
  const [project, setProject] = useState("all");

  const projects = [
    ...new Map(
      myTasks.map((task) => [
        task.projectId,
        {
          id: task.projectId,
          name: task.project.name,
        },
      ]),
    ).values(),
  ];

  const visible = myTasks.filter(
    (task) => project === "all" || task.projectId === project,
  );

  const handleDrop = (event, status) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");
    setStatus(
      myTasks.find((task) => task.id === id),
      status,
    );
  };

  return (
    <>
      <PageHeader
        title="Board"
        description="Move your tasks between Pending and In Progress."
        breadcrumbs={["Workspace", "Board"]}
      />

      <div className="mb-4">
        <Select
          variant="filled"
          className="w-full sm:w-60"
          value={project}
          onChange={setProject}
          options={withAll("All Projects", toOptions(projects))}
          aria-label="Filter by project"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {TASK_STATUSES.map((status) => {
          const column = visible.filter((task) => task.status === status);

          return (
            <section
              key={status}
              aria-label={status}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handleDrop(event, status)}
              className="min-h-40 space-y-3 rounded-lg border border-line bg-sidebar p-3"
            >
              <header className="flex items-center justify-between">
                <TaskStatusTag status={status} />
                <span className="text-xs text-ink-3">{column.length}</span>
              </header>

              {column.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  statuses={TASK_STATUSES}
                  onMove={setStatus}
                />
              ))}

              {!column.length && (
                <p className="m-0 py-6 text-center text-xs text-ink-3">
                  No tasks here
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

export default KanbanBoard;
