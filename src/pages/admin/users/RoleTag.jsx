const ROLE_STYLES = {
  Admin: {
    label: "Admin",
    className: "bg-accent-soft text-accent",
  },
  User: {
    label: "User",
    className: "bg-raised text-ink-2",
  },
};

function RoleTag({ role = "User" }) {
  const roleStyle = ROLE_STYLES[role] ?? ROLE_STYLES.User;

  return (
    <span
      className={`inline-flex items-center justify-self-start rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${roleStyle.className}`}
    >
      {roleStyle.label}
    </span>
  );
}

export default RoleTag;