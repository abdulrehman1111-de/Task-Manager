const ROLES = {
  Admin: { label: "Admin", cls: "bg-accent-soft text-accent" },
  User: { label: "User", cls: "bg-raised text-ink-2" },
};

function RoleTag({ role = "User" }) {
  const r = ROLES[role] ?? ROLES.User;

  return (
    <span
      className={`inline-flex items-center justify-self-start rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${r.cls}`}
    >
      {r.label}
    </span>
  );
}

export default RoleTag;
