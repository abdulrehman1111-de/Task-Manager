const FILL = {
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

function ProgressBar({
  value = 0,
  tone = "accent",
  size = "md",
  showLabel = false,
}) {
  const pct = Math.min(100, Math.max(0, value));

  return (
    <div className="flex items-center gap-2.5">
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-full bg-raised ${size === "sm" ? "h-1" : "h-1.5"}`}
      >
        <div
          className={`h-full rounded-full ${FILL[tone] ?? FILL.accent}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-9 shrink-0 text-right text-xs font-medium text-ink-2">
          {pct}%
        </span>
      )}
    </div>
  );
}

export default ProgressBar;
