import { Form, Input, Select } from "antd";

import FormModal from "../../../components/common/FormModal.jsx";
import { useWorkspace } from "../../../features/workspace/useWorkspace.js";
import {
  taskStatusOptions,
  toOptions,
} from "../../../utils/options.js";

function TaskFormModal({ mode = "add", open, task, onClose, onSubmit }) {
  const { projects, tasks } = useWorkspace();

  const [form] = Form.useForm();

  const isEdit = mode === "edit";
  const selectedProjectId = Form.useWatch("project", form);

  // Get team members from the selected project.
  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  );

  const teamMembers = selectedProject?.team ?? [];

  // Only top-level tasks from the selected project can be parent tasks.
  const parentTaskOptions = tasks
    .filter(
      (item) =>
        !item.parentTask && item.projectId === selectedProjectId,
    )
    .map((item) => ({
      value: item.id,
      label: item.title,
    }));

  // Fill the form with existing values when editing.
  const initialValues =
    isEdit && task
      ? {
          title: task.title,
          description: task.description,
          project: task.projectId,
          assignedUser: task.assignedUser?.id,
          status: task.status,
          parentTask: task.parentTask ?? undefined,
        }
      : {
          status: "Pending",
        };

  // Clear old selections when the project changes.
  function handleValuesChange(changedValues) {
    if ("project" in changedValues) {
      form.setFieldsValue({
        assignedUser: undefined,
        parentTask: undefined,
      });
    }
  }

  return (
    <FormModal
      form={form}
      open={open}
      title={isEdit ? "Edit task" : "Add task"}
      intro="Create a task in a project, assign it to a member and choose its status."
      okText={isEdit ? "Save Changes" : "Create Task"}
      initialValues={initialValues}
      onValuesChange={handleValuesChange}
      onClose={onClose}
      onSubmit={onSubmit}
    >
      {/* Task title */}
      <Form.Item
        label="Title"
        name="title"
        rules={[
          {
            required: true,
            whitespace: true,
            message: "Enter a title",
          },
        ]}
      >
        <Input maxLength={200} placeholder="e.g. Create login page" />
      </Form.Item>

      {/* Task description */}
      <Form.Item label="Description" name="description">
        <Input.TextArea
          rows={3}
          maxLength={5000}
          placeholder="What needs to be done?"
        />
      </Form.Item>

      {/* Project and assigned user */}
      <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
        <Form.Item
          label="Project"
          name="project"
          rules={[
            {
              required: true,
              message: "Select a project",
            },
          ]}
        >
          <Select
            showSearch
            optionFilterProp="label"
            placeholder="Select project"
            options={toOptions(projects)}
            disabled={isEdit}
          />
        </Form.Item>

        <Form.Item
          label="Assigned user"
          name="assignedUser"
          extra={
            selectedProjectId && !teamMembers.length
              ? "This project has no members yet."
              : undefined
          }
        >
          <Select
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="Unassigned"
            options={toOptions(teamMembers)}
          />
        </Form.Item>
      </div>

      {/* Task status */}
      <Form.Item label="Status" name="status">
        <Select options={taskStatusOptions} />
      </Form.Item>

      {/* Parent task is available only when creating a task. */}
      {!isEdit && (
        <Form.Item
          label="Parent task"
          name="parentTask"
          extra="Optional. Choose a task to create a subtask."
          style={{ marginBottom: 16 }}
        >
          <Select
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="No parent task"
            options={parentTaskOptions}
          />
        </Form.Item>
      )}
    </FormModal>
  );
}

export default TaskFormModal;