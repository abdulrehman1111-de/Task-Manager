import ConfirmDeleteModal from "../../../components/common/ConfirmDeleteModal.jsx";
import TaskStatusTag from "./TaskStatusTag.jsx";

function DeleteTaskModal({ open, task, onClose, onConfirm }) {
  return (
    <ConfirmDeleteModal
      open={open}
      title="Delete task"
      okText="Delete Task"
      onClose={onClose}
      onConfirm={onConfirm}
    >
      <p className="m-0 text-[13px] text-ink-2">
        The task and its subtasks will be removed.
      </p>

      {task && (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-sidebar p-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-ink">
              {task.title}
            </div>
            <div className="truncate text-xs text-ink-3">
              {task.project.name} · {task.assignedUser?.name ?? "Unassigned"}
            </div>
          </div>
          <TaskStatusTag status={task.status} />
        </div>
      )}

      <p className="m-0 mt-4 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
        This action is permanent and cannot be undone.
      </p>
    </ConfirmDeleteModal>
  );
}

export default DeleteTaskModal;
