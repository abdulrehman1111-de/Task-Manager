import { Link } from "react-router-dom";
import SectionCard from "../../../components/common/SectionCard.jsx";
import AvatarGroup from "../../../components/common/AvatarGroup.jsx";
import EmptyState from "../../../components/common/EmptyState.jsx";

const GRID =
  "md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-center md:gap-3";

function RecentProjects({ projects }) {
  return (
    <SectionCard
      title="Recent projects"
      subtitle="Most recently created"
      extra={
        <Link to="/admin/projects" className="text-xs text-accent">
          View all
        </Link>
      }
      bodyClassName="p-0"
      className="h-full"
    >
      <div
        className={`hidden border-b border-line px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-3 ${GRID}`}
      >
        <span>Project</span>
        <span>Team members</span>
      </div>

      {!projects.length && <EmptyState title="No projects yet" />}

      <ul className="m-0 list-none divide-y divide-line p-0">
        {projects.map((project) => (
          <li
            key={project.id}
            className={`flex flex-col gap-3 px-4 py-3 transition-colors hover:bg-raised/40 ${GRID}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white"
                style={{ background: project.color }}
              >
                {project.name.charAt(0).toUpperCase()}
              </span>

              <div className="min-w-0">
                <div className="truncate text-[13px] font-medium text-ink">
                  {project.name}
                </div>
                <div className="truncate text-xs text-ink-3">
                  {project.description || "No description"}
                </div>
              </div>
            </div>

            <div>
              {project.team.length ? (
                <AvatarGroup users={project.team} max={4} />
              ) : (
                <span className="text-xs text-ink-3">No members assigned</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

export default RecentProjects;
