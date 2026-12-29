import { useState } from "react";
import { Button } from "antd";
import {
  FolderOpenOutlined,
  PlusOutlined,
  SearchOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import PageHeader from "../../components/layout/PageHeader.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import ProjectsToolbar from "./projects/ProjectsToolbar.jsx";
import ProjectsTable from "./projects/ProjectsTable.jsx";
import ProjectsPagination from "./projects/ProjectsPagination.jsx";
import ProjectFormModal from "./projects/ProjectFormModal.jsx";
import DeleteProjectModal from "./projects/DeleteProjectModal.jsx";
import {
  useAction,
  useWorkspace,
} from "../../features/workspace/useWorkspace.js";
import {
  createProject,
  deleteProject,
  updateProject,
} from "../../services/projectService.js";
import { fromProjectForm } from "../../services/mappers.js";

function Projects() {
  const { projects } = useWorkspace();
  const action = useAction();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [modal, setModal] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  const searchText = query.trim().toLowerCase();
  const filtered = projects.filter((project) => {
    const projectText = `${project.name} ${project.description}`.toLowerCase();
    return !searchText || projectText.includes(searchText);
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

  const openFor = (type) => (project) => {
    setActiveProject(project);
    setModal(type);
  };

  const closeModal = () => setModal(null);

  const save = async (values) => {
    const body = fromProjectForm(values);
    const ok =
      modal === "edit"
        ? await action(
            () => updateProject(activeProject.id, body),
            "Project updated",
          )
        : await action(() => createProject(body), "Project created");

    if (ok) closeModal();
  };

  const remove = async () => {
    const ok = await action(
      () => deleteProject(activeProject.id),
      "Project deleted",
    );
    if (ok) closeModal();
  };

  const memberIds = projects.flatMap((project) =>
    project.team.map((member) => member.id),
  );
  const assignedMembers = new Set(memberIds).size;
  const assignments = projects.reduce(
    (total, project) => total + project.team.length,
    0,
  );

  const stats = [
    {
      label: "Total projects",
      value: projects.length,
      icon: FolderOpenOutlined,
      tone: "accent",
    },
    {
      label: "Assigned members",
      value: assignedMembers,
      icon: TeamOutlined,
      tone: "info",
    },
    {
      label: "Team assignments",
      value: assignments,
      icon: UserOutlined,
      tone: "success",
    },
  ];

  return (
    <>
      <PageHeader
        title="Projects"
        description="Create projects and manage their team members."
        breadcrumbs={["Admin", "Projects"]}
        actions={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setModal("add")}
          >
            Add Project
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <SectionCard className="mt-4" bodyClassName="p-0">
        <ProjectsToolbar query={query} onQuery={withReset(setQuery)} />

        {visible.length > 0 ? (
          <>
            <ProjectsTable
              projects={visible}
              onEdit={openFor("edit")}
              onDelete={openFor("delete")}
            />
            <ProjectsPagination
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
            title={projects.length ? "No projects found" : "No projects yet"}
            description={
              projects.length
                ? "Try a different search."
                : "Use Add Project to create the first one."
            }
          />
        )}
      </SectionCard>

      <ProjectFormModal
        mode="add"
        open={modal === "add"}
        onClose={closeModal}
        onSubmit={save}
      />
      <ProjectFormModal
        mode="edit"
        open={modal === "edit"}
        project={activeProject}
        onClose={closeModal}
        onSubmit={save}
      />
      <DeleteProjectModal
        open={modal === "delete"}
        project={activeProject}
        onClose={closeModal}
        onConfirm={remove}
      />
    </>
  );
}

export default Projects;
