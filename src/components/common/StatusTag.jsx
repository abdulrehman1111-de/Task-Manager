const STATUS = {
  todo: { label: 'To Do', pill: 'bg-raised text-ink-2', dot: 'bg-ink-3' },
  in_progress: { label: 'In Progress', pill: 'bg-info/15 text-info', dot: 'bg-info' },
  in_review: { label: 'In Review', pill: 'bg-warning/15 text-warning', dot: 'bg-warning' },
  done: { label: 'Done', pill: 'bg-success/15 text-success', dot: 'bg-success' },
  blocked: { label: 'Blocked', pill: 'bg-danger/15 text-danger', dot: 'bg-danger' },
}

function StatusTag({ status = 'todo' }) {
  const s = STATUS[status] ?? STATUS.todo

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${s.pill}`}>
      <span className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

export default StatusTag
