import {
  AppstoreOutlined,
  CheckSquareOutlined,
  DashboardOutlined,
  FolderOpenOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";

// Sidebar navigation for each role.
export const shellConfig = {
  admin: {
    brand: "Admin Console",
    badge: "Admin",
    nav: [
      {
        key: "dashboard",
        label: "Dashboard",
        to: "/admin",
        icon: DashboardOutlined,
        end: true,
      },
      { key: "users", label: "Users", to: "/admin/users", icon: TeamOutlined },
      {
        key: "projects",
        label: "Projects",
        to: "/admin/projects",
        icon: FolderOpenOutlined,
      },
      {
        key: "tasks",
        label: "Tasks",
        to: "/admin/tasks",
        icon: CheckSquareOutlined,
      },
      {
        key: "profile",
        label: "Profile",
        to: "/admin/profile",
        icon: UserOutlined,
      },
    ],
  },
  user: {
    brand: "My Workspace",
    badge: null,
    nav: [
      {
        key: "dashboard",
        label: "Dashboard",
        to: "/user",
        icon: DashboardOutlined,
        end: true,
      },
      {
        key: "projects",
        label: "My Projects",
        to: "/user/projects",
        icon: FolderOpenOutlined,
      },
      {
        key: "board",
        label: "Board",
        to: "/user/board",
        icon: AppstoreOutlined,
      },
      {
        key: "tasks",
        label: "My Tasks",
        to: "/user/tasks",
        icon: CheckSquareOutlined,
      },
      {
        key: "profile",
        label: "Profile",
        to: "/user/profile",
        icon: UserOutlined,
      },
    ],
  },
};
