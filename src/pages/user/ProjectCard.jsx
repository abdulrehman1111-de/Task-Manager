import { Link } from "react-router-dom";
import AvatarGroup from "../../components/common/AvatarGroup.jsx";

function ProjectCard({ project }) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-lg border border-line bg-surface p-4">
      <h3 className="m-0 flex min-w-0 items-center gap-2 text-sm font-semibold text-ink">
        <span
          className="size-2.5 shrink-0 rounded-sm"
          style={{ background: project.color }}
        />
        <span className="truncate">{project.name}</span>
      </h3>

      <p className="m-0 flex-1 text-[13px] text-ink-2">
        {project.description || "No description provided."}
      </p>

      <div className="flex items-center justify-between gap-3">
        <AvatarGroup users={project.team} max={4} />
        <span className="text-xs text-ink-3">
          {project.team.length}{" "}
          {project.team.length === 1 ? "member" : "members"}
        </span>
      </div>

      <Link
        to={`/user/tasks?project=${project.id}`}
        className="text-xs font-medium text-accent"
      >
        View my tasks
      </Link>
    </article>
  );
}

export default ProjectCard;
