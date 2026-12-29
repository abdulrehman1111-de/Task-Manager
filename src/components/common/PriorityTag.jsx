import { FlagFilled } from '@ant-design/icons'

const PRIORITY = {
  urgent: { label: 'Urgent', cls: 'text-danger' },
  high: { label: 'High', cls: 'text-warning' },
  normal: { label: 'Normal', cls: 'text-info' },
  low: { label: 'Low', cls: 'text-ink-3' },
}

function PriorityTag({ priority = 'normal', showLabel = true }) {
  const p = PRIORITY[priority] ?? PRIORITY.normal

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${p.cls}`}
      title={showLabel ? undefined : p.label}
    >
      <FlagFilled className="text-[11px]" />
      {showLabel && <span className="text-ink-2">{p.label}</span>}
    </span>
  )
}

export default PriorityTag
