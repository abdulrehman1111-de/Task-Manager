import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  CheckSquareOutlined,
  ClockCircleOutlined,
  FolderOpenOutlined,
  SyncOutlined,
} from "@ant-design/icons";
import PageHeader from "../../components/layout/PageHeader.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import TaskOverview from "../admin/dashboard/TaskOverview.jsx";
import RecentTasks from "../admin/dashboard/RecentTasks.jsx";
import ProjectCard from "./ProjectCard.jsx";
import TaskList from "./TaskList.jsx";
import { useWorkspace } from "../../features/workspace/useWorkspace.js";
import { useMyTasks } from "../../features/workspace/useMyTasks.js";
import { summarizeStatuses } from "../../utils/summary.js";

function UserDashboard() {
  const name = useSelector((state) => state.auth.user.name);
  const { projects } = useWorkspace();
  const myTasks = useMyTasks();
  const overview = summarizeStatuses(myTasks);
  const [pending, inProgress] = overview.segments;

  const stats = [
    {
      label: "Assigned projects",
      value: projects.length,
      icon: FolderOpenOutlined,
      tone: "accent",
    },
    {
      label: "Total tasks",
      value: myTasks.length,
      icon: CheckSquareOutlined,
      tone: "info",
    },
    {
      label: "Pending tasks",
      value: pending.count,
      icon: ClockCircleOutlined,
      tone: "warning",
    },
    {
      label: "In progress tasks",
      value: inProgress.count,
      icon: SyncOutlined,
      tone: "info",
    },
  ];

  return (
    <>
      <PageHeader
        title={`Welcome back, ${name.split(" ")[0]}`}
        description="Here is what is on your plate."
        breadcrumbs={["Workspace", "Dashboard"]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
        <TaskOverview {...overview} />
        <SectionCard
          title="Upcoming tasks"
          extra={
            <Link to="/user/tasks" className="text-xs text-accent">
              All tasks
            </Link>
          }
          bodyClassName="p-0"
          className="min-w-0"
        >
          <TaskList tasks={myTasks.slice(0, 4)} />
        </SectionCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <SectionCard
          title="My projects"
          extra={
            <Link to="/user/projects" className="text-xs text-accent">
              All projects
            </Link>
          }
          className="min-w-0"
        >
          {!projects.length && (
            <EmptyState
              title="No projects yet"
              description="An admin has not added you to a project."
            />
          )}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </SectionCard>
        <RecentTasks tasks={myTasks} />
      </div>
    </>
  );
}

export default UserDashboard;
