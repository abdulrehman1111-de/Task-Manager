import { Avatar } from "antd";
import ConfirmDeleteModal from "../../../components/common/ConfirmDeleteModal.jsx";
import RoleTag from "./RoleTag.jsx";

function DeleteUserModal({ open, user, onClose, onConfirm }) {
  return (
    <ConfirmDeleteModal
      open={open}
      title="Delete user"
      okText="Delete User"
      onClose={onClose}
      onConfirm={onConfirm}
    >
      <p className="m-0 text-[13px] text-ink-2">
        The account is removed from all projects, its tasks become unassigned
        and its comments are deleted.
      </p>
      {user && (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-sidebar p-3">
          <Avatar
            size={36}
            style={{
              backgroundColor: user.color,
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {user.initials}
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-ink">
              {user.name}
            </div>
            <div className="truncate text-xs text-ink-3">{user.email}</div>
          </div>
          <RoleTag role={user.role} />
        </div>
      )}
      <p className="m-0 mt-4 text-xs text-ink-3">
        This action cannot be undone.
      </p>
    </ConfirmDeleteModal>
  );
}

export default DeleteUserModal;
