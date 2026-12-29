import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "antd";
import {
  CheckSquareOutlined,
  ClockCircleOutlined,
  PlusOutlined,
  SearchOutlined,
  SyncOutlined,
} from "@ant-design/icons";

import PageHeader from "../../components/layout/PageHeader.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

import TasksToolbar from "./tasks/TasksToolbar.jsx";
import TasksTable from "./tasks/TasksTable.jsx";
import TasksPagination from "./tasks/TasksPagination.jsx";
import TaskFormModal from "./tasks/TaskFormModal.jsx";
import DeleteTaskModal from "./tasks/DeleteTaskModal.jsx";

import {
  useAction,
  useWorkspace,
} from "../../features/workspace/useWorkspace.js";

import {
  createSubtask,
  createTask,
  deleteTask,
  updateTask,
} from "../../services/taskService.js";

import { fromTaskForm } from "../../services/mappers.js";

function Tasks() {
  const { tasks } = useWorkspace();
  const action = useAction();

  // Search and filter state.
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";

  const [status, setStatus] = useState("all");
  const [project, setProject] = useState("all");
  const [assignee, setAssignee] = useState("all");

  // Pagination state.
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modal state.
  const [modal, setModal] = useState(null);
  const [activeTask, setActiveTask] = useState(null);

  // Search tasks by title, description, project or assignee.
  const searchText = query.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    if (status !== "all" && task.status !== status) {
      return false;
    }

    if (project !== "all" && task.projectId !== project) {
      return false;
    }

    if (assignee !== "all" && task.assignedUser?.id !== assignee) {
      return false;
    }

    const taskText = [
      task.title,
      task.description,
      task.project.name,
      task.assignedUser?.name ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return taskText.includes(searchText);
  });

  // Calculate the current page.
  const pageCount = Math.max(1, Math.ceil(filteredTasks.length / pageSize));

  const currentPage = Math.min(page, pageCount);

  const visibleTasks = filteredTasks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // Update search text and return to the first page.
  function handleSearchChange(value) {
    setParams(value ? { q: value } : {}, { replace: true });
    setPage(1);
  }

  // Update filters and return to the first page.
  function handleStatusChange(value) {
    setStatus(value);
    setPage(1);
  }

  function handleProjectChange(value) {
    setProject(value);
    setPage(1);
  }

  function handleAssigneeChange(value) {
    setAssignee(value);
    setPage(1);
  }

  function handlePageSizeChange(value) {
    setPageSize(value);
    setPage(1);
  }

  // Open the Add Task modal.
  function openAddModal() {
    setActiveTask(null);
    setModal("add");
  }

  // Open the Edit Task modal.
  function openEditModal(task) {
    setActiveTask(task);
    setModal("edit");
  }

  // Open the Delete Task modal.
  function openDeleteModal(task) {
    setActiveTask(task);
    setModal("delete");
  }

  // Close the current modal.
  function closeModal() {
    setModal(null);
  }

  // Create, update or create a subtask.
  async function saveTask(values) {
    const body = fromTaskForm(values);

    let success;

    if (modal === "edit") {
      success = await action(
        () => updateTask(activeTask, body),
        "Task updated",
      );
    } else if (values.parentTask) {
      success = await action(
        () => createSubtask(values.parentTask, body),
        "Subtask created",
      );
    } else {
      success = await action(
        () => createTask(values.project, body),
        "Task created",
      );
    }

    if (success) {
      closeModal();
    }
  }

  // Delete the selected task.
  async function removeTask() {
    const success = await action(() => deleteTask(activeTask), "Task deleted");

    if (success) {
      closeModal();
    }
  }

  // Count tasks with a particular status.
  function countTasks(statusName) {
    return tasks.filter((task) => task.status === statusName).length;
  }

  // Dashboard statistics.
  const stats = [
    {
      label: "Total tasks",
      value: tasks.length,
      icon: CheckSquareOutlined,
      tone: "accent",
      hint: "including subtasks",
    },
    {
      label: "Pending",
      value: countTasks("Pending"),
      icon: ClockCircleOutlined,
      tone: "warning",
    },
    {
      label: "In progress",
      value: countTasks("In Progress"),
      icon: SyncOutlined,
      tone: "info",
    },
  ];

  return (
    <>
      <PageHeader
        title="Tasks"
        description="Manage tasks, subtasks and assignments across your projects."
        breadcrumbs={["Admin", "Tasks"]}
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
            Add Task
          </Button>
        }
      />

      {/* Task statistics */}
      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Task list and filters */}
      <SectionCard className="mt-4" bodyClassName="p-0">
        <TasksToolbar
          query={query}
          onQuery={handleSearchChange}
          status={status}
          onStatus={handleStatusChange}
          project={project}
          onProject={handleProjectChange}
          assignee={assignee}
          onAssignee={handleAssigneeChange}
        />

        {visibleTasks.length > 0 ? (
          <>
            <TasksTable
              tasks={visibleTasks}
              allTasks={tasks}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
            />

            <TasksPagination
              page={currentPage}
              pageSize={pageSize}
              total={filteredTasks.length}
              onPage={setPage}
              onPageSize={handlePageSizeChange}
            />
          </>
        ) : (
          <EmptyState
            icon={SearchOutlined}
            title={tasks.length ? "No tasks found" : "No tasks yet"}
            description={
              tasks.length
                ? "Try a different search or filter."
                : "Create a project first, then add tasks to it."
            }
          />
        )}
      </SectionCard>

      {/* Create task */}
      <TaskFormModal
        mode="add"
        open={modal === "add"}
        onClose={closeModal}
        onSubmit={saveTask}
      />

      {/* Edit task */}
      <TaskFormModal
        mode="edit"
        open={modal === "edit"}
        task={activeTask}
        onClose={closeModal}
        onSubmit={saveTask}
      />

      {/* Delete task */}
      <DeleteTaskModal
        open={modal === "delete"}
        task={activeTask}
        onClose={closeModal}
        onConfirm={removeTask}
      />
    </>
  );
}

export default Tasks;
