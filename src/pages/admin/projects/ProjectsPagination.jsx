import { Button, Select } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { pageSizeOptions } from "../../../utils/options.js";

function ProjectsPagination({ page, pageSize, total, onPage, onPageSize }) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
      <span className="text-xs text-ink-2">
        Showing{" "}
        <span className="font-medium text-ink">
          {from}–{to}
        </span>{" "}
        of <span className="font-medium text-ink">{total}</span> projects
      </span>

      <div className="flex flex-wrap items-center gap-3">
        <Select
          size="small"
          variant="filled"
          className="w-28"
          value={pageSize}
          onChange={onPageSize}
          options={pageSizeOptions}
          aria-label="Rows per page"
        />
        <span className="text-xs text-ink-2">
          Page <span className="font-medium text-ink">{page}</span> of{" "}
          {pageCount}
        </span>
        <div className="flex gap-1.5">
          <Button
            size="small"
            icon={<LeftOutlined />}
            disabled={page <= 1}
            onClick={() => onPage(page - 1)}
            aria-label="Previous page"
          />
          <Button
            size="small"
            icon={<RightOutlined />}
            disabled={page >= pageCount}
            onClick={() => onPage(page + 1)}
            aria-label="Next page"
          />
        </div>
      </div>
    </div>
  );
}

export default ProjectsPagination;
