import {
  CheckSquareOutlined,
  ClockCircleOutlined,
  FolderOpenOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import PageHeader from "../../components/layout/PageHeader.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import TaskOverview from "./dashboard/TaskOverview.jsx";
import RecentProjects from "./dashboard/RecentProjects.jsx";
import RecentTasks from "./dashboard/RecentTasks.jsx";
import TeamOverview from "./dashboard/TeamOverview.jsx";
import { useWorkspace } from "../../features/workspace/useWorkspace.js";
import { summarizeStatuses } from "../../utils/summary.js";

function AdminDashboard() {
  const { users, projects, tasks } = useWorkspace();

  const stats = [
    {
      label: "Total users",
      value: users.length,
      icon: TeamOutlined,
      tone: "accent",
    },
    {
      label: "Total projects",
      value: projects.length,
      icon: FolderOpenOutlined,
      tone: "info",
    },
    {
      label: "Total tasks",
      value: tasks.length,
      icon: CheckSquareOutlined,
      tone: "warning",
      hint: "including subtasks",
    },
    {
      label: "Pending tasks",
      value: tasks.filter((task) => task.status === "Pending").length,
      icon: ClockCircleOutlined,
      tone: "success",
    },
  ];

  const members = users.filter((user) => user.role === "User");

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Projects, tasks and team workload at a glance."
        breadcrumbs={["Admin", "Dashboard"]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
        <div className="min-w-0">
          <TaskOverview {...summarizeStatuses(tasks)} />
        </div>

        <div className="min-w-0">
          <RecentProjects projects={projects.slice(-6).reverse()} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <TeamOverview members={members} tasks={tasks} />
        </div>

        <div className="min-w-0">
          <RecentTasks tasks={tasks} />
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
