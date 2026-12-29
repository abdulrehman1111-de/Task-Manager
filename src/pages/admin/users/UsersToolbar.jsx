import { Input, Select } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const roleOptions = [
  { value: "all", label: "All Roles" },
  { value: "Admin", label: "Admin" },
  { value: "User", label: "User" },
];

function UsersToolbar({ query, onQuery, role, onRole }) {
  return (
    <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <Input
          variant="filled"
          allowClear
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          prefix={<SearchOutlined className="text-ink-3" />}
          placeholder="Search by name or email…"
          aria-label="Search users"
        />
      </div>
      <div className="sm:w-40">
        <Select
          variant="filled"
          className="w-full"
          value={role}
          onChange={onRole}
          options={roleOptions}
          aria-label="Filter by role"
        />
      </div>
    </div>
  );
}

export default UsersToolbar;
