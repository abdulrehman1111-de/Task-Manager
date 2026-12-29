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
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const [status, setStatus] = useState("all");
  const [project, setProject] = useState("all");
  const [assignee, setAssignee] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [modal, setModal] = useState(null);
  const [activeTask, setActiveTask] = useState(null);

  const searchText = query.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (status !== "all" && task.status !== status) return false;
    if (project !== "all" && task.projectId !== project) return false;
    if (assignee !== "all" && task.assignedUser?.id !== assignee) return false;

    const taskText =
      `${task.title} ${task.description} ${task.project.name} ${task.assignedUser?.name ?? ""}`.toLowerCase();

    return !searchText || taskText.includes(searchText);
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const withReset = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const openFor = (type) => (task) => {
    setActiveTask(task);
    setModal(type);
  };

  const closeModal = () => setModal(null);

  const save = async (values) => {
    const body = fromTaskForm(values);
    let ok;

    if (modal === "edit") {
      ok = await action(() => updateTask(activeTask, body), "Task updated");
    } else if (values.parentTask) {
      ok = await action(
        () => createSubtask(values.parentTask, body),
        "Subtask created",
      );
    } else {
      ok = await action(() => createTask(values.project, body), "Task created");
    }

    if (ok) closeModal();
  };

  const remove = async () => {
    const ok = await action(() => deleteTask(activeTask), "Task deleted");
    if (ok) closeModal();
  };

  const count = (value) => tasks.filter((task) => task.status === value).length;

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
      value: count("Pending"),
      icon: ClockCircleOutlined,
      tone: "warning",
    },
    {
      label: "In progress",
      value: count("In Progress"),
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
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setModal("add")}
          >
            Add Task
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <SectionCard className="mt-4" bodyClassName="p-0">
        <TasksToolbar
          query={query}
          onQuery={withReset((value) =>
            setParams(value ? { q: value } : {}, { replace: true }),
          )}
          status={status}
          onStatus={withReset(setStatus)}
          project={project}
          onProject={withReset(setProject)}
          assignee={assignee}
          onAssignee={withReset(setAssignee)}
        />

        {visible.length > 0 ? (
          <>
            <TasksTable
              tasks={visible}
              allTasks={tasks}
              onEdit={openFor("edit")}
              onDelete={openFor("delete")}
            />
            <TasksPagination
              page={currentPage}
              pageSize={pageSize}
              total={filtered.length}
              onPage={setPage}
              onPageSize={withReset(setPageSize)}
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

      <TaskFormModal
        mode="add"
        open={modal === "add"}
        onClose={closeModal}
        onSubmit={save}
      />
      <TaskFormModal
        mode="edit"
        open={modal === "edit"}
        task={activeTask}
        onClose={closeModal}
        onSubmit={save}
      />
      <DeleteTaskModal
        open={modal === "delete"}
        task={activeTask}
        onClose={closeModal}
        onConfirm={remove}
      />
    </>
  );
}

export default Tasks;
