import { useState } from "react";
import { Select } from "antd";

import PageHeader from "../../components/layout/PageHeader.jsx";
import TaskStatusTag from "../admin/tasks/TaskStatusTag.jsx";
import TaskCard from "./TaskCard.jsx";

import { useSetStatus } from "../../features/workspace/useWorkspace.js";
import { useMyTasks } from "../../features/workspace/useMyTasks.js";

import {
  TASK_STATUSES,
  toOptions,
  withAll,
} from "../../utils/options.js";

function KanbanBoard() {
  const myTasks = useMyTasks();
  const setStatus = useSetStatus();

  const [project, setProject] = useState("all");

  // Get unique projects from the user's tasks.
  const projects = [];
  const seenProjectIds = new Set();

  for (const task of myTasks) {
    if (!seenProjectIds.has(task.projectId)) {
      seenProjectIds.add(task.projectId);

      projects.push({
        id: task.projectId,
        name: task.project.name,
      });
    }
  }

  // Show all tasks or only tasks from the selected project.
  const visibleTasks = myTasks.filter(
    (task) => project === "all" || task.projectId === project,
  );

  // Handle a task dropped into another status column.
  function handleDrop(event, newStatus) {
    event.preventDefault();

    const taskId = event.dataTransfer.getData("text/plain");
    const selectedTask = myTasks.find((task) => task.id === taskId);

    if (selectedTask) {
      setStatus(selectedTask, newStatus);
    }
  }

  return (
    <>
      <PageHeader
        title="Board"
        description="Move your tasks between Pending and In Progress."
        breadcrumbs={["Workspace", "Board"]}
      />

      {/* Project filter */}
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

      {/* Kanban columns */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {TASK_STATUSES.map((status) => {
          const columnTasks = visibleTasks.filter(
            (task) => task.status === status,
          );

          return (
            <section
              key={status}
              aria-label={status}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handleDrop(event, status)}
              className="min-h-40 space-y-3 rounded-lg border border-line bg-sidebar p-3"
            >
              {/* Column heading */}
              <header className="flex items-center justify-between">
                <TaskStatusTag status={status} />

                <span className="text-xs text-ink-3">
                  {columnTasks.length}
                </span>
              </header>

              {/* Tasks in this column */}
              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  statuses={TASK_STATUSES}
                  onMove={setStatus}
                />
              ))}

              {/* Empty column message */}
              {!columnTasks.length && (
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