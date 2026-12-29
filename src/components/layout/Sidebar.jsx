import { NavLink } from "react-router-dom";
import { Avatar, Tooltip } from "antd";
import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ThunderboltFilled,
} from "@ant-design/icons";

function Sidebar({ config, collapsed, onToggle, onLogout }) {
  const { brand, badge, nav, user } = config;

  return (
    <aside
      className={[
        "flex h-full shrink-0 flex-col border-r border-line bg-sidebar transition-[width] duration-200",
        collapsed ? "w-14" : "w-58",
      ].join(" ")}
    >
      {badge && <div className="h-0.5 w-full bg-accent" />}

      {/* Brand */}
      <div className="flex h-14 items-center gap-2.5 px-3.5">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-accent text-white">
          <ThunderboltFilled />
        </div>
        {!collapsed && (
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-semibold text-ink">
              Task Manager
            </div>
            <div className="truncate text-[11px] text-ink-3">{brand}</div>
          </div>
        )}
        {!collapsed && badge && (
          <span className="ml-auto rounded bg-accent-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
            {badge}
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav
        className="scroll-thin flex-1 space-y-0.5 overflow-y-auto px-2 py-2"
        aria-label="Main navigation"
      >
        {nav.map((item) => {
          const Icon = item.icon;
          const link = (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  "flex h-9 items-center gap-3 rounded-md text-[13px] font-medium transition-colors",
                  collapsed ? "justify-center" : "px-2.5",
                  isActive
                    ? "bg-accent-soft text-accent"
                    : "text-ink-2 hover:bg-raised hover:text-ink",
                ].join(" ")
              }
            >
              <Icon className="text-base" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
          return collapsed ? (
            <Tooltip key={item.key} title={item.label} placement="right">
              {link}
            </Tooltip>
          ) : (
            link
          );
        })}
      </nav>

      {/* Footer */}
      <div className="space-y-1 border-t border-line p-2">
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={[
            "flex h-8 w-full cursor-pointer items-center gap-3 rounded-md border-0 bg-transparent text-[13px] text-ink-3 transition-colors hover:bg-raised hover:text-ink",
            collapsed ? "justify-center" : "px-2.5",
          ].join(" ")}
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          {!collapsed && <span>Collapse</span>}
        </button>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Log out"
          title="Log out"
          className={[
            "flex h-8 w-full cursor-pointer items-center gap-3 rounded-md border-0 bg-transparent text-[13px] text-ink-3 transition-colors hover:bg-raised hover:text-ink",
            collapsed ? "justify-center" : "px-2.5",
          ].join(" ")}
        >
          <LogoutOutlined />
          {!collapsed && <span>Log out</span>}
        </button>

        <div
          className={[
            "flex items-center gap-2.5 rounded-md p-1.5",
            collapsed ? "justify-center" : "",
          ].join(" ")}
        >
          <Avatar
            size={28}
            style={{
              backgroundColor: user.color,
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {user.initials}
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[13px] font-medium text-ink">
                {user.name}
              </div>
              <div className="truncate text-[11px] text-ink-3">{user.role}</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
