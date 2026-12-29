import { useState } from "react";
import { Button } from "antd";
import {
  SafetyOutlined,
  SearchOutlined,
  TeamOutlined,
  UserAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import PageHeader from "../../components/layout/PageHeader.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import UsersToolbar from "./users/UsersToolbar.jsx";
import UsersTable from "./users/UsersTable.jsx";
import UsersPagination from "./users/UsersPagination.jsx";
import UserFormModal from "./users/UserFormModal.jsx";
import DeleteUserModal from "./users/DeleteUserModal.jsx";
import { useSelector } from "react-redux";
import {
  useAction,
  useWorkspace,
} from "../../features/workspace/useWorkspace.js";
import {
  createUser,
  deleteUser,
  updateUser,
} from "../../services/userService.js";

function Users() {
  const { users } = useWorkspace();
  const myId = useSelector((state) => state.auth.user._id);
  const action = useAction();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [modal, setModal] = useState(null); // 'add' | 'edit' | 'delete' | null
  const [activeUser, setActiveUser] = useState(null);

  const searchText = query.trim().toLowerCase();
  const filtered = users.filter((user) => {
    if (role !== "all" && user.role !== role) return false;

    const userText = `${user.name} ${user.email}`.toLowerCase();
    return !searchText || userText.includes(searchText);
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const withReset = (setter) => (value) => {
    setter(value);
    setPage(1);
  };
  const openFor = (type) => (user) => {
    setActiveUser(user);
    setModal(type);
  };
  const closeModal = () => setModal(null);

  const save = async ({ name, email, password }) => {
    const ok =
      modal === "edit"
        ? await action(
            () => updateUser(activeUser.id, { name, email }),
            "User updated",
          )
        : await action(
            () => createUser({ name, email, password }),
            "User created",
          );
    if (ok) closeModal();
  };
  const remove = async () => {
    const ok = await action(() => deleteUser(activeUser.id), "User deleted");
    if (ok) closeModal();
  };

  const admins = users.filter((u) => u.role === "Admin").length;
  const stats = [
    {
      label: "Total users",
      value: users.length,
      icon: TeamOutlined,
      tone: "accent",
    },
    {
      label: "Administrators",
      value: admins,
      icon: SafetyOutlined,
      tone: "info",
    },
    {
      label: "Members",
      value: users.length - admins,
      icon: UserOutlined,
      tone: "success",
    },
  ];

  return (
    <>
      <PageHeader
        title="Users"
        description="Manage team members and their access."
        breadcrumbs={["Admin", "Users"]}
        actions={
          <Button
            type="primary"
            icon={<UserAddOutlined />}
            onClick={() => setModal("add")}
          >
            Add User
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-3 md:gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <SectionCard className="mt-4" bodyClassName="p-0">
        <UsersToolbar
          query={query}
          onQuery={withReset(setQuery)}
          role={role}
          onRole={withReset(setRole)}
        />

        {visible.length > 0 ? (
          <>
            <UsersTable
              users={visible}
              myId={myId}
              onEdit={openFor("edit")}
              onDelete={openFor("delete")}
            />
            <UsersPagination
              page={currentPage}
              pageSize={pageSize}
              total={filtered.length}
              onPage={setPage}
              onPageSize={withReset(setPageSize)}
            />
          </>
        ) : (
          <EmptyState
            icon={SearchOutlined}
            title="No users found"
            description="Try a different name or email, or adjust the role filter."
          />
        )}
      </SectionCard>

      <UserFormModal
        mode="add"
        open={modal === "add"}
        onClose={closeModal}
        onSubmit={save}
      />
      <UserFormModal
        mode="edit"
        open={modal === "edit"}
        user={activeUser}
        onClose={closeModal}
        onSubmit={save}
      />
      <DeleteUserModal
        open={modal === "delete"}
        user={activeUser}
        onClose={closeModal}
        onConfirm={remove}
      />
    </>
  );
}

export default Users;
