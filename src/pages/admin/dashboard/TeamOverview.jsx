import { Link } from "react-router-dom";
import { Avatar } from "antd";
import EmptyState from "../../../components/common/EmptyState.jsx";
import SectionCard from "../../../components/common/SectionCard.jsx";

const GRID =
  "sm:grid sm:grid-cols-[minmax(0,1.3fr)_140px_minmax(0,1fr)] sm:items-center sm:gap-4";

function TeamOverview({ members, tasks }) {
  const rows = members.map((user) => {
    const assignedTasks = tasks.filter(
      (task) => task.assignedUser?.id === user.id,
    );
    const inProgressCount = assignedTasks.filter(
      (task) => task.status === "In Progress",
    ).length;

    return {
      user,
      assignedCount: assignedTasks.length,
      inProgressCount,
    };
  });

  return (
    <SectionCard
      title="Team overview"
      subtitle="Assigned workload"
      extra={
        <Link to="/admin/users" className="text-xs text-accent">
          View all
        </Link>
      }
      bodyClassName="p-0"
      className="h-full"
    >
      <div
        className={`hidden border-b border-line px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-3 ${GRID}`}
      >
        <span>Member</span>
        <span>Assigned tasks</span>
        <span>In progress</span>
      </div>

      {!rows.length && <EmptyState title="No team members yet" />}

      <ul className="m-0 list-none divide-y divide-line p-0">
        {rows.map(({ user, assignedCount, inProgressCount }) => (
          <li
            key={user.id}
            className={`flex flex-col gap-2.5 px-4 py-3 ${GRID}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar
                size={32}
                style={{
                  backgroundColor: user.color,
                  fontSize: 12,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {user.initials}
              </Avatar>

              <div className="min-w-0">
                <div className="truncate text-[13px] font-medium text-ink">
                  {user.name}
                </div>
                <div className="truncate text-xs text-ink-3">{user.email}</div>
              </div>
            </div>

            <div className="text-xs text-ink-2">
              <span className="text-[13px] font-medium text-ink">
                {assignedCount}
              </span>{" "}
              tasks
            </div>

            <div className="text-xs text-ink-2">
              <span className="text-[13px] font-medium text-ink">
                {inProgressCount}
              </span>{" "}
              in progress
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

export default TeamOverview;
