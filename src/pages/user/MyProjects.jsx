import { useState } from "react";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import PageHeader from "../../components/layout/PageHeader.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { useWorkspace } from "../../features/workspace/useWorkspace.js";

function MyProjects() {
  const { projects } = useWorkspace();
  const [query, setQuery] = useState("");

  const text = query.trim().toLowerCase();
  const visible = projects.filter((project) =>
    `${project.name} ${project.description}`.toLowerCase().includes(text),
  );

  return (
    <>
      <PageHeader
        title="My Projects"
        description="Projects you are part of."
        breadcrumbs={["Workspace", "My Projects"]}
      />

      <div className="mb-4">
        <Input
          variant="filled"
          allowClear
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          prefix={<SearchOutlined className="text-ink-3" />}
          placeholder="Search projects..."
          aria-label="Search projects"
        />
      </div>

      {visible.length ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={projects.length ? "No projects found" : "No projects yet"}
          description={
            projects.length
              ? "Try a different search."
              : "An admin has not added you to a project."
          }
        />
      )}
    </>
  );
}

export default MyProjects;
