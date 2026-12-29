import { useState } from "react";
import { useSelector } from "react-redux";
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

  // Search and filter state.
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");

  // Pagination state.
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modal state.
  const [modal, setModal] = useState(null);
  const [activeUser, setActiveUser] = useState(null);

  // Search users by name or email.
  const searchText = query.trim().toLowerCase();

  const filteredUsers = users.filter((user) => {
    if (role !== "all" && user.role !== role) {
      return false;
    }

    const userText = `${user.name} ${user.email}`.toLowerCase();

    return userText.includes(searchText);
  });

  // Calculate the current page.
  const pageCount = Math.max(
    1,
    Math.ceil(filteredUsers.length / pageSize),
  );

  const currentPage = Math.min(page, pageCount);

  const visibleUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // Update search and role filters.
  function handleSearchChange(value) {
    setQuery(value);
    setPage(1);
  }

  function handleRoleChange(value) {
    setRole(value);
    setPage(1);
  }

  // Update the page size.
  function handlePageSizeChange(value) {
    setPageSize(value);
    setPage(1);
  }

  // Open the Add User modal.
  function openAddModal() {
    setActiveUser(null);
    setModal("add");
  }

  // Open the Edit User modal.
  function openEditModal(user) {
    setActiveUser(user);
    setModal("edit");
  }

  // Open the Delete User modal.
  function openDeleteModal(user) {
    setActiveUser(user);
    setModal("delete");
  }

  // Close the current modal.
  function closeModal() {
    setModal(null);
  }

  // Create a user or update an existing user.
  async function saveUser({ name, email, password }) {
    let success;

    if (modal === "edit") {
      success = await action(
        () => updateUser(activeUser.id, { name, email }),
        "User updated",
      );
    } else {
      success = await action(
        () => createUser({ name, email, password }),
        "User created",
      );
    }

    if (success) {
      closeModal();
    }
  }

  // Delete the selected user.
  async function removeUser() {
    const success = await action(
      () => deleteUser(activeUser.id),
      "User deleted",
    );

    if (success) {
      closeModal();
    }
  }

  // Calculate user statistics.
  const adminCount = users.filter(
    (user) => user.role === "Admin",
  ).length;

  const memberCount = users.length - adminCount;

  const stats = [
    {
      label: "Total users",
      value: users.length,
      icon: TeamOutlined,
      tone: "accent",
    },
    {
      label: "Administrators",
      value: adminCount,
      icon: SafetyOutlined,
      tone: "info",
    },
    {
      label: "Members",
      value: memberCount,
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
            onClick={openAddModal}
          >
            Add User
          </Button>
        }
      />

      {/* User statistics */}
      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-3 md:gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* User list and filters */}
      <SectionCard className="mt-4" bodyClassName="p-0">
        <UsersToolbar
          query={query}
          onQuery={handleSearchChange}
          role={role}
          onRole={handleRoleChange}
        />

        {visibleUsers.length > 0 ? (
          <>
            <UsersTable
              users={visibleUsers}
              myId={myId}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
            />

            <UsersPagination
              page={currentPage}
              pageSize={pageSize}
              total={filteredUsers.length}
              onPage={setPage}
              onPageSize={handlePageSizeChange}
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

      {/* Create user */}
      <UserFormModal
        mode="add"
        open={modal === "add"}
        onClose={closeModal}
        onSubmit={saveUser}
      />

      {/* Edit user */}
      <UserFormModal
        mode="edit"
        open={modal === "edit"}
        user={activeUser}
        onClose={closeModal}
        onSubmit={saveUser}
      />

      {/* Delete user */}
      <DeleteUserModal
        open={modal === "delete"}
        user={activeUser}
        onClose={closeModal}
        onConfirm={removeUser}
      />
    </>
  );
}

export default Users;