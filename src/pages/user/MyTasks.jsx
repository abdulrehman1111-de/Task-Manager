import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Input, Select } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import PageHeader from "../../components/layout/PageHeader.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import TaskList from "./TaskList.jsx";

import { useWorkspace } from "../../features/workspace/useWorkspace.js";
import { useMyTasks } from "../../features/workspace/useMyTasks.js";

import { taskStatusOptions, toOptions, withAll } from "../../utils/options.js";

function MyTasks() {
  const { projects } = useWorkspace();
  const myTasks = useMyTasks();

  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState("all");

  const query = params.get("q") ?? "";
  const project = params.get("project") ?? "all";

  // Update a URL parameter without removing the other filters.
  function updateUrlParam(key, value) {
    const nextParams = new URLSearchParams(params);

    if (value && value !== "all") {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }

    setParams(nextParams, { replace: true });
  }

  // Search tasks by title, description or project.
  const searchText = query.trim().toLowerCase();

  const visibleTasks = myTasks.filter((task) => {
    if (status !== "all" && task.status !== status) {
      return false;
    }

    if (project !== "all" && task.projectId !== project) {
      return false;
    }

    const taskText = [task.title, task.description, task.project.name]
      .join(" ")
      .toLowerCase();

    return taskText.includes(searchText);
  });

  return (
    <>
      <PageHeader
        title="My Tasks"
        description="Tasks assigned to you."
        breadcrumbs={["Workspace", "My Tasks"]}
      />

      <SectionCard bodyClassName="p-0">
        {/* Search and filters */}
        <div className="grid grid-cols-1 gap-3 border-b border-line p-4 md:grid-cols-3">
          <Input
            variant="filled"
            allowClear
            value={query}
            onChange={(event) => updateUrlParam("q", event.target.value)}
            prefix={<SearchOutlined className="text-ink-3" />}
            placeholder="Search tasks..."
            aria-label="Search tasks"
          />

          <Select
            variant="filled"
            value={status}
            onChange={setStatus}
            options={withAll("All Statuses", taskStatusOptions)}
            aria-label="Filter by status"
          />

          <Select
            variant="filled"
            value={project}
            onChange={(value) => updateUrlParam("project", value)}
            options={withAll("All Projects", toOptions(projects))}
            aria-label="Filter by project"
          />
        </div>

        {/* Filtered task list */}
        <TaskList tasks={visibleTasks} />
      </SectionCard>
    </>
  );
}

export default MyTasks;
