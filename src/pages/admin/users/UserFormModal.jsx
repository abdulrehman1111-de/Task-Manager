import { Form, Input } from "antd";
import FormModal from "../../../components/common/FormModal.jsx";

// New accounts always get the User role; the backend does not allow role changes.
function UserFormModal({ mode = "add", open, user, onClose, onSubmit }) {
  const isEdit = mode === "edit";

  return (
    <FormModal
      open={open}
      width={460}
      title={isEdit ? "Edit user" : "Add user"}
      intro={
        isEdit
          ? "Update this team member’s details."
          : "Add a team member. New accounts have the User role."
      }
      okText={isEdit ? "Save Changes" : "Create User"}
      initialValues={
        isEdit && user ? { name: user.name, email: user.email } : {}
      }
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <Form.Item
        label="Full name"
        name="name"
        rules={[{ required: true, whitespace: true, message: "Enter a name" }]}
      >
        <Input maxLength={100} placeholder="e.g. Jordan Ellis" />
      </Form.Item>
      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, type: "email", message: "Enter a valid email" },
        ]}
      >
        <Input placeholder="name@company.com" autoComplete="off" />
      </Form.Item>
      {!isEdit && (
        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, min: 8, message: "Use at least 8 characters" },
          ]}
        >
          <Input.Password
            placeholder="Create a password"
            autoComplete="new-password"
          />
        </Form.Item>
      )}
    </FormModal>
  );
}

export default UserFormModal;
