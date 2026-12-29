import { Avatar, Button, Dropdown } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
} from "@ant-design/icons";

import RoleTag from "./RoleTag.jsx";
import { formatDate } from "../../../utils/format.js";

// Layout shared by the table heading and user rows.
const GRID =
  "md:grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.7fr)_72px_108px_36px] md:items-center md:gap-3";

// Edit and delete actions for each user.
function RowActions({ user, myId, onEdit, onDelete }) {
  const menu = {
    items: [
      {
        key: "edit",
        icon: <EditOutlined />,
        label: "Edit user",
      },
      {
        type: "divider",
      },
      {
        key: "delete",
        icon: <DeleteOutlined />,
        label: "Delete user",
        danger: true,
        disabled: user.id === myId,
      },
    ],

    onClick: ({ key }) => {
      if (key === "edit") {
        onEdit(user);
      } else if (key === "delete") {
        onDelete(user);
      }
    },
  };

  return (
    <Dropdown menu={menu} trigger={["click"]} placement="bottomRight">
      <Button
        type="text"
        size="small"
        icon={<MoreOutlined />}
        aria-label={`Actions for ${user.name}`}
      />
    </Dropdown>
  );
}

function UsersTable({ users, myId, onEdit, onDelete }) {
  return (
    <>
      {/* Table headings */}
      <div
        className={`hidden border-b border-line px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-3 ${GRID}`}
      >
        <span>User</span>
        <span>Email</span>
        <span>Role</span>
        <span>Joined</span>
        <span />
      </div>

      {/* User rows */}
      <ul className="m-0 list-none divide-y divide-line p-0">
        {users.map((user) => (
          <li
            key={user.id}
            className={`px-4 py-3 transition-colors hover:bg-raised/40 ${GRID}`}
          >
            {/* User information */}
            <div className="flex min-w-0 items-center gap-3">
              <Avatar
                size={32}
                style={{
                  backgroundColor: user.color,
                  fontSize: 12,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {user.initials}
              </Avatar>

              <div className="min-w-0">
                <div className="truncate text-[13px] font-medium text-ink">
                  {user.name}
                </div>

                <div className="truncate text-xs text-ink-3 md:hidden">
                  {user.email}
                </div>
              </div>

              {/* Actions on smaller screens */}
              <div className="ml-auto md:hidden">
                <RowActions
                  user={user}
                  myId={myId}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </div>
            </div>

            {/* Email on larger screens */}
            <div
              className="hidden min-w-0 truncate text-[13px] text-ink-2 md:block"
              title={user.email}
            >
              {user.email}
            </div>

            {/* Role and joining date */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2 md:contents">
              <RoleTag role={user.role} />

              <span className="ml-auto text-xs whitespace-nowrap text-ink-3 md:ml-0 md:text-ink-2">
                {formatDate(user.createdAt)}
              </span>
            </div>

            {/* Actions on larger screens */}
            <div className="hidden justify-end md:flex">
              <RowActions
                user={user}
                myId={myId}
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

export default UsersTable;