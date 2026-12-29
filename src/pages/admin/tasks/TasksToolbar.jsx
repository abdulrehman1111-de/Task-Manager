import { Input, Select } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useWorkspace } from "../../../features/workspace/useWorkspace.js";
import {
  taskStatusOptions,
  toOptions,
  withAll,
} from "../../../utils/options.js";

function TasksToolbar({
  query,
  onQuery,
  status,
  onStatus,
  project,
  onProject,
  assignee,
  onAssignee,
}) {
  const { projects, users } = useWorkspace();
  const statusOptions = withAll("All Statuses", taskStatusOptions);
  const projectOptions = withAll("All Projects", toOptions(projects));
  const assigneeOptions = withAll(
    "All Assignees",
    toOptions(users.filter((user) => user.role === "User")),
  );

  return (
    <div className="flex flex-col gap-3 border-b border-line p-4 xl:flex-row xl:items-center">
      <div className="min-w-0 flex-1">
        <Input
          variant="filled"
          allowClear
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          prefix={<SearchOutlined className="text-ink-3" />}
          placeholder="Search by task, project or assignee..."
          aria-label="Search tasks"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 md:grid-cols-3">
        <Select
          variant="filled"
          className="w-full xl:w-36"
          value={status}
          onChange={onStatus}
          options={statusOptions}
          aria-label="Filter by status"
        />

        <Select
          variant="filled"
          className="w-full xl:w-48"
          showSearch
          optionFilterProp="label"
          value={project}
          onChange={onProject}
          options={projectOptions}
          aria-label="Filter by project"
        />

        <Select
          variant="filled"
          className="w-full xl:w-44"
          showSearch
          optionFilterProp="label"
          value={assignee}
          onChange={onAssignee}
          options={assigneeOptions}
          aria-label="Filter by assignee"
        />
      </div>
    </div>
  );
}

export default TasksToolbar;
