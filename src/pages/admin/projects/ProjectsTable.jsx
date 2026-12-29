import { Button, Dropdown } from "antd";
import { DeleteOutlined, EditOutlined, MoreOutlined } from "@ant-design/icons";
import AvatarGroup from "../../../components/common/AvatarGroup.jsx";

const GRID =
  "xl:grid xl:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_100px_36px] xl:items-center xl:gap-3";

function RowActions({ project, onEdit, onDelete }) {
  const menu = {
    items: [
      { key: "edit", icon: <EditOutlined />, label: "Edit project" },
      { type: "divider" },
      {
        key: "delete",
        icon: <DeleteOutlined />,
        label: "Delete project",
        danger: true,
      },
    ],
    onClick: ({ key }) =>
      key === "edit" ? onEdit(project) : onDelete(project),
  };

  return (
    <Dropdown menu={menu} trigger={["click"]} placement="bottomRight">
      <Button
        type="text"
        size="small"
        icon={<MoreOutlined />}
        aria-label={`Actions for ${project.name}`}
      />
    </Dropdown>
  );
}

function ProjectsTable({ projects, onEdit, onDelete }) {
  return (
    <>
      <div
        className={`hidden border-b border-line px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-3 ${GRID}`}
      >
        <span>Project</span>
        <span>Assigned team</span>
        <span>Members</span>
        <span />
      </div>

      <ul className="m-0 list-none divide-y divide-line p-0">
        {projects.map((project) => (
          <li
            key={project.id}
            className={`px-4 py-3 transition-colors hover:bg-raised/40 ${GRID}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white"
                style={{ background: project.color }}
                aria-hidden="true"
              >
                {project.name.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium text-ink">
                  {project.name}
                </div>
                <div
                  className="truncate text-xs text-ink-3"
                  title={project.description}
                >
                  {project.description || "No description"}
                </div>
              </div>
              <div className="xl:hidden">
                <RowActions
                  project={project}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 xl:contents">
              <div>
                {project.team.length > 0 ? (
                  <AvatarGroup users={project.team} max={4} />
                ) : (
                  <span className="text-xs text-ink-3">
                    No members assigned
                  </span>
                )}
              </div>
              <span className="text-xs text-ink-2">
                {project.team.length}{" "}
                {project.team.length === 1 ? "member" : "members"}
              </span>
            </div>

            <div className="hidden justify-end xl:flex">
              <RowActions
                project={project}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ProjectsTable;
