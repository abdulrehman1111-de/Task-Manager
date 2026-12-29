import SectionCard from '../../../components/common/SectionCard.jsx'
import ProgressBar from '../../../components/common/ProgressBar.jsx'
import { palette } from '../../../styles/theme.js'

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function TaskOverview({ total, segments }) {
  // Pre-compute each arc's start offset along the ring.
  const arcs = segments.reduce((acc, seg) => {
    const start = acc.length ? acc[acc.length - 1].end : 0
    const length = total ? (seg.count / total) * CIRCUMFERENCE : 0
    return [...acc, { ...seg, start, end: start + length, length }]
  }, [])

  return (
    <SectionCard title="Task overview" subtitle="Status distribution across all projects" className="h-full">
      <div className="flex flex-col items-center gap-5 sm:flex-row xl:flex-col">
        <div className="relative size-36 shrink-0">
          <svg viewBox="0 0 140 140" className="size-full" role="img" aria-label="Task status distribution">
            <g transform="rotate(-90 70 70)" fill="none" strokeWidth="12">
              <circle cx="70" cy="70" r={RADIUS} stroke={palette.raised} />
              {arcs.map((arc) => (
                <circle
                  key={arc.key}
                  cx="70"
                  cy="70"
                  r={RADIUS}
                  stroke={palette[arc.tone]}
                  strokeDasharray={`${Math.max(arc.length - 2, 0)} ${CIRCUMFERENCE - Math.max(arc.length - 2, 0)}`}
                  strokeDashoffset={-arc.start}
                />
              ))}
            </g>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold leading-none text-ink">{total.toLocaleString('en-US')}</span>
            <span className="mt-1 text-[11px] text-ink-3">Total tasks</span>
          </div>
        </div>

        <ul className="m-0 w-full list-none space-y-4 p-0">
          {segments.map((seg) => (
            <li key={seg.key}>
              <div className="mb-1.5 flex items-center justify-between text-[13px]">
                <span className="flex items-center gap-2 text-ink">
                  <span className="size-2 rounded-full" style={{ background: palette[seg.tone] }} />
                  {seg.label}
                </span>
                <span className="text-ink-2">
                  {seg.count.toLocaleString('en-US')} <span className="ml-1 font-medium text-ink">{seg.percent}%</span>
                </span>
              </div>
              <ProgressBar value={seg.percent} tone={seg.tone} size="sm" />
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  )
}

export default TaskOverview
