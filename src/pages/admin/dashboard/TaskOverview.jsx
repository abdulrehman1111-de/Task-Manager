import SectionCard from "../../../components/common/SectionCard.jsx";
import ProgressBar from "../../../components/common/ProgressBar.jsx";
import { palette } from "../../../styles/theme.js";

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Calculate the position and size of each chart segment.
function getChartArcs(segments, total) {
  const arcs = [];
  let start = 0;

  for (const segment of segments) {
    const length = total
      ? (segment.count / total) * CIRCUMFERENCE
      : 0;

    arcs.push({
      ...segment,
      start,
      length,
    });

    start += length;
  }

  return arcs;
}

function TaskOverview({ total, segments }) {
  const arcs = getChartArcs(segments, total);

  return (
    <SectionCard
      title="Task overview"
      subtitle="Status distribution across all projects"
      className="h-full"
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row xl:flex-col">
        {/* Circular task chart */}
        <div className="relative size-36 shrink-0">
          <svg
            viewBox="0 0 140 140"
            className="size-full"
            role="img"
            aria-label="Task status distribution"
          >
            <g transform="rotate(-90 70 70)" fill="none" strokeWidth="12">
              <circle cx="70" cy="70" r={RADIUS} stroke={palette.raised} />

              {arcs.map((arc) => {
                const visibleLength = Math.max(arc.length - 2, 0);

                return (
                  <circle
                    key={arc.key}
                    cx="70"
                    cy="70"
                    r={RADIUS}
                    stroke={palette[arc.tone]}
                    strokeDasharray={`${visibleLength} ${CIRCUMFERENCE - visibleLength}`}
                    strokeDashoffset={-arc.start}
                  />
                );
              })}
            </g>
          </svg>

          {/* Total task count */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold leading-none text-ink">
              {total.toLocaleString("en-US")}
            </span>

            <span className="mt-1 text-[11px] text-ink-3">
              Total tasks
            </span>
          </div>
        </div>

        {/* Task status details */}
        <ul className="m-0 w-full list-none space-y-4 p-0">
          {segments.map((segment) => (
            <li key={segment.key}>
              <div className="mb-1.5 flex items-center justify-between text-[13px]">
                <span className="flex items-center gap-2 text-ink">
                  <span
                    className="size-2 rounded-full"
                    style={{ background: palette[segment.tone] }}
                  />

                  {segment.label}
                </span>

                <span className="text-ink-2">
                  {segment.count.toLocaleString("en-US")}{" "}
                  <span className="ml-1 font-medium text-ink">
                    {segment.percent}%
                  </span>
                </span>
              </div>

              <ProgressBar
                value={segment.percent}
                tone={segment.tone}
                size="sm"
              />
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
}

export default TaskOverview;