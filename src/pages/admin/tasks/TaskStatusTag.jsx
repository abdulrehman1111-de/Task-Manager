// Backend task statuses ('Pending' | 'In Progress'). The shared StatusTag has fixed
// labels ("To Do"), so this small tag reuses its pill styling and the same colors the
// Dashboard task overview uses (Pending = warning, In Progress = info).
const STATUS = {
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
  const s = STATUS[status] ?? STATUS.Pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 justify-self-start rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${s.pill}`}
    >
      <span className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export default TaskStatusTag;
