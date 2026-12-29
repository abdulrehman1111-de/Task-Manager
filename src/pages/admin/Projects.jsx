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

  // Search and pagination state.
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Controls which modal is currently open.
  const [modal, setModal] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  // Filter projects using the search text.
  const searchText = query.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const projectText =
      `${project.name} ${project.description}`.toLowerCase();

    return projectText.includes(searchText);
  });

  // Calculate the current page and its projects.
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);

  const visibleProjects = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // Reset pagination when the search changes.
  function handleSearchChange(value) {
    setQuery(value);
    setPage(1);
  }

  // Reset pagination when the page size changes.
  function handlePageSizeChange(value) {
    setPageSize(value);
    setPage(1);
  }

  // Open the Add Project modal.
  function openAddModal() {
    setActiveProject(null);
    setModal("add");
  }

  // Open the Edit Project modal.
  function openEditModal(project) {
    setActiveProject(project);
    setModal("edit");
  }

  // Open the Delete Project modal.
  function openDeleteModal(project) {
    setActiveProject(project);
    setModal("delete");
  }

  // Close the currently open modal.
  function closeModal() {
    setModal(null);
  }

  // Create or update a project.
  async function saveProject(values) {
    const body = fromProjectForm(values);

    let success;

    if (modal === "edit") {
      success = await action(
        () => updateProject(activeProject.id, body),
        "Project updated",
      );
    } else {
      success = await action(
        () => createProject(body),
        "Project created",
      );
    }

    if (success) {
      closeModal();
    }
  }

  // Delete the selected project.
  async function removeProject() {
    const success = await action(
      () => deleteProject(activeProject.id),
      "Project deleted",
    );

    if (success) {
      closeModal();
    }
  }

  // Count assigned members and team assignments.
  const memberIds = projects.flatMap((project) =>
    project.team.map((member) => member.id),
  );

  const assignedMembers = new Set(memberIds).size;

  const assignments = projects.reduce(
    (total, project) => total + project.team.length,
    0,
  );

  // Dashboard statistics.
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
            onClick={openAddModal}
          >
            Add Project
          </Button>
        }
      />

      {/* Project statistics */}
      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Project list */}
      <SectionCard className="mt-4" bodyClassName="p-0">
        <ProjectsToolbar
          query={query}
          onQuery={handleSearchChange}
        />

        {visibleProjects.length > 0 ? (
          <>
            <ProjectsTable
              projects={visibleProjects}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
            />

            <ProjectsPagination
              page={currentPage}
              pageSize={pageSize}
              total={filtered.length}
              onPage={setPage}
              onPageSize={handlePageSizeChange}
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

      {/* Create project */}
      <ProjectFormModal
        mode="add"
        open={modal === "add"}
        onClose={closeModal}
        onSubmit={saveProject}
      />

      {/* Edit project */}
      <ProjectFormModal
        mode="edit"
        open={modal === "edit"}
        project={activeProject}
        onClose={closeModal}
        onSubmit={saveProject}
      />

      {/* Delete project */}
      <DeleteProjectModal
        open={modal === "delete"}
        project={activeProject}
        onClose={closeModal}
        onConfirm={removeProject}
      />
    </>
  );
}

export default Projects;