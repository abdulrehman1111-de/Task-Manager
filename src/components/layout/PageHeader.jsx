function PageHeader({ title, description, breadcrumbs = [], actions }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        {breadcrumbs.length > 0 && (
          <div className="mb-1 flex items-center gap-1.5 text-xs text-ink-3">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb} className="flex items-center gap-1.5">
                {i > 0 && <span>/</span>}
                <span
                  className={i === breadcrumbs.length - 1 ? "text-ink-2" : ""}
                >
                  {crumb}
                </span>
              </span>
            ))}
          </div>
        )}
        <h1 className="m-0 text-[22px] font-semibold leading-tight text-ink">
          {title}
        </h1>
        {description && (
          <p className="m-0 mt-1 text-[13px] text-ink-2">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export default PageHeader;
