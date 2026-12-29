import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

function ProjectsToolbar({ query, onQuery }) {
  return (
    <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <Input
          variant="filled"
          allowClear
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          prefix={<SearchOutlined className="text-ink-3" />}
          placeholder="Search by project name or description..."
          aria-label="Search projects"
        />
      </div>
    </div>
  );
}

export default ProjectsToolbar;
