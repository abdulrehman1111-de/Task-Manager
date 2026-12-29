import { Form, Input, Select } from "antd";
import FormModal from "../../../components/common/FormModal.jsx";
import { useWorkspace } from "../../../features/workspace/useWorkspace.js";
import { toOptions } from "../../../utils/options.js";

function ProjectFormModal({ mode = "add", open, project, onClose, onSubmit }) {
  const { users } = useWorkspace();
  const isEdit = mode === "edit";
  const memberOptions = toOptions(users.filter((user) => user.role === "User"));

  const initialValues =
    isEdit && project
      ? {
          name: project.name,
          description: project.description,
          members: project.team.map((member) => member.id),
        }
      : { members: [] };

  return (
    <FormModal
      open={open}
      title={isEdit ? "Edit project" : "Add project"}
      intro="A project has a name, description and assigned team members."
      okText={isEdit ? "Save Changes" : "Create Project"}
      initialValues={initialValues}
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <Form.Item
        label="Project name"
        name="name"
        rules={[
          { required: true, whitespace: true, message: "Enter a project name" },
        ]}
      >
        <Input maxLength={200} placeholder="e.g. Student Management System" />
      </Form.Item>

      <Form.Item label="Description" name="description">
        <Input.TextArea
          rows={3}
          maxLength={5000}
          placeholder="What is this project about?"
        />
      </Form.Item>

      <Form.Item
        label="Team members"
        name="members"
        style={{ marginBottom: 16 }}
      >
        <Select
          mode="multiple"
          allowClear
          maxTagCount="responsive"
          placeholder="Select team members"
          options={memberOptions}
          optionFilterProp="label"
        />
      </Form.Item>
    </FormModal>
  );
}

export default ProjectFormModal;
