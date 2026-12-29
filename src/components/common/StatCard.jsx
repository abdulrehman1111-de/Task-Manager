import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  MinusOutlined,
} from "@ant-design/icons";

const TONES = {
  accent: "bg-accent-soft text-accent",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  danger: "bg-danger/15 text-danger",
  info: "bg-info/15 text-info",
};

const TRENDS = {
  up: { cls: "text-success", Icon: ArrowUpOutlined },
  down: { cls: "text-danger", Icon: ArrowDownOutlined },
  neutral: { cls: "text-ink-3", Icon: MinusOutlined },
};

function StatCard({
  label,
  value,
  icon: Icon,
  tone = "accent",
  delta,
  trend = "neutral",
  hint,
}) {
  const trendStyle = TRENDS[trend] ?? TRENDS.neutral;
  const TrendIcon = trendStyle.Icon;

  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-xs font-medium text-ink-2">{label}</div>
          <div className="mt-1.5 text-2xl font-semibold leading-none text-ink">
            {value}
          </div>
        </div>
        {Icon && (
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-base ${TONES[tone] ?? TONES.accent}`}
          >
            <Icon />
          </div>
        )}
      </div>
      {(delta || hint) && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          {delta && (
            <span
              className={`flex items-center gap-1 font-medium ${trendStyle.cls}`}
            >
              <TrendIcon className="text-[10px]" />
              {delta}
            </span>
          )}
          {hint && <span className="text-ink-3">{hint}</span>}
        </div>
      )}
    </div>
  );
}

export default StatCard;
