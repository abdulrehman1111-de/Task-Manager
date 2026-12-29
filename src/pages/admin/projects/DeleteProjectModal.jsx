import ConfirmDeleteModal from "../../../components/common/ConfirmDeleteModal.jsx";

function DeleteProjectModal({ open, project, onClose, onConfirm }) {
  return (
    <ConfirmDeleteModal
      open={open}
      title="Delete project"
      okText="Delete Project"
      onClose={onClose}
      onConfirm={onConfirm}
    >
      <p className="m-0 text-[13px] text-ink-2">
        The project and its tasks will be removed.
      </p>

      {project && (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-sidebar p-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-semibold text-white"
            style={{ background: project.color }}
            aria-hidden="true"
          >
            {project.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-ink">
              {project.name}
            </div>
            <div className="truncate text-xs text-ink-3">
              {project.description}
            </div>
          </div>
        </div>
      )}

      <p className="m-0 mt-4 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
        This action is permanent and cannot be undone.
      </p>
    </ConfirmDeleteModal>
  );
}

export default DeleteProjectModal;
