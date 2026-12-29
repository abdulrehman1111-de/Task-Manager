function SectionCard({
  title,
  subtitle,
  extra,
  children,
  className = "",
  bodyClassName = "p-4",
}) {
  const hasHeader = title || extra;

  return (
    <section
      className={`rounded-lg border border-line bg-surface ${className}`}
    >
      {hasHeader && (
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0">
            {title && (
              <h2 className="m-0 truncate text-sm font-semibold text-ink">
                {title}
              </h2>
            )}
            {subtitle && <p className="m-0 text-xs text-ink-3">{subtitle}</p>}
          </div>
          {extra && <div className="shrink-0">{extra}</div>}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export default SectionCard;
