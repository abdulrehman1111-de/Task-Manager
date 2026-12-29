import { InboxOutlined } from "@ant-design/icons";

function EmptyState({
  icon: Icon = InboxOutlined,
  title,
  description,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-accent-soft text-xl text-accent">
        <Icon />
      </div>
      <h3 className="m-0 text-sm font-semibold text-ink">{title}</h3>
      {description && (
        <p className="m-0 mt-1 max-w-sm text-[13px] text-ink-2">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default EmptyState;
