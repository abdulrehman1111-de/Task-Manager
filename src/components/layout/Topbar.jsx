import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

// Pressing Enter opens the task list with the search text applied.
function Topbar({ variant }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function searchTasks() {
    const searchText = query.trim();
    const path = `/${variant}/tasks`;

    navigate(searchText ? `${path}?q=${encodeURIComponent(searchText)}` : path);
    setQuery("");
  }

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-canvas px-4 md:px-6">
      <div className="w-full max-w-md">
        <Input
          variant="filled"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onPressEnter={searchTasks}
          prefix={<SearchOutlined className="text-ink-3" />}
          placeholder="Search tasks and press Enter…"
          aria-label="Search all tasks"
        />
      </div>
    </header>
  );
}

export default Topbar;
