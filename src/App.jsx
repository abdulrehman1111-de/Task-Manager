import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import AppShell from "./components/layout/AppShell.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import Users from "./pages/admin/Users.jsx";
import Projects from "./pages/admin/Projects.jsx";
import Tasks from "./pages/admin/Tasks.jsx";
import UserDashboard from "./pages/user/UserDashboard.jsx";
import MyProjects from "./pages/user/MyProjects.jsx";
import MyTasks from "./pages/user/MyTasks.jsx";
import KanbanBoard from "./pages/user/KanbanBoard.jsx";
import TaskDetails from "./pages/user/TaskDetails.jsx";
import Profile from "./pages/user/Profile.jsx";
import SessionGate from "./components/protected/SessionGate.jsx";
import ProtectedRoute from "./components/protected/ProtectedRoute.jsx";
import Login from "./pages/auth/Login.jsx";
import { ROLE_HOME } from "./features/auth/roles.js";

function HomeRedirect() {
  const user = useSelector((state) => state.auth.user);
  return <Navigate to={user ? ROLE_HOME[user.role] : "/login"} replace />;
}

function App() {
  return (
    <SessionGate>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute role="Admin" />}>
          <Route path="/admin" element={<AppShell variant="admin" />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="projects" element={<Projects />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="User" />}>
          <Route path="/user" element={<AppShell variant="user" />}>
            <Route index element={<UserDashboard />} />
            <Route path="projects" element={<MyProjects />} />
            <Route path="tasks" element={<MyTasks />} />
            <Route path="board" element={<KanbanBoard />} />
            <Route path="tasks/:taskId" element={<TaskDetails />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </SessionGate>
  );
}

export default App;
