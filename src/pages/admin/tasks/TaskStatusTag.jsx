// Colours and labels for the backend task statuses.
const STATUS_STYLES = {
  Pending: {
    label: "Pending",
    pill: "bg-warning/15 text-warning",
    dot: "bg-warning",
  },

  "In Progress": {
    label: "In Progress",
    pill: "bg-info/15 text-info",
    dot: "bg-info",
  },
};

function TaskStatusTag({ status = "Pending" }) {
  // Use Pending when the status is missing or unknown.
  const statusStyle = STATUS_STYLES[status] ?? STATUS_STYLES.Pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 justify-self-start rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${statusStyle.pill}`}
    >
      <span className={`size-1.5 rounded-full ${statusStyle.dot}`} />

      {statusStyle.label}
    </span>
  );
}

export default TaskStatusTag;