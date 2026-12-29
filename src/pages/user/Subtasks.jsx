import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button, Form, Input, Popconfirm, Select } from "antd";

import SectionCard from "../../components/common/SectionCard.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import FormModal from "../../components/common/FormModal.jsx";
import TaskStatusTag from "../admin/tasks/TaskStatusTag.jsx";

import {
  useAction,
  useWorkspace,
} from "../../features/workspace/useWorkspace.js";

import {
  createSubtask,
  deleteTask,
  updateTask,
} from "../../services/taskService.js";

import { fromTaskForm } from "../../services/mappers.js";
import {
  taskStatusOptions,
  toOptions,
} from "../../utils/options.js";

function Subtasks({ parent }) {
  const myId = useSelector((state) => state.auth.user._id);
  const { tasks } = useWorkspace();
  const action = useAction();

  // Store the subtask currently being edited.
  // An empty object means a new subtask is being created.
  const [activeSubtask, setActiveSubtask] = useState(null);

  // Get subtasks belonging to the current parent task.
  const subtasks = tasks.filter(
    (task) => task.parentTask === parent.id,
  );

  const isEditing = Boolean(activeSubtask?.id);

  // Set the initial form values.
  const initialValues = isEditing
    ? {
        title: activeSubtask.title,
        description: activeSubtask.description,
        status: activeSubtask.status,
        assignedUser: activeSubtask.assignedUser?.id,
      }
    : {
        status: "Pending",
        assignedUser: myId,
      };

  // Open the form to create a subtask.
  function openAddModal() {
    setActiveSubtask({});
  }

  // Open the form to edit an existing subtask.
  function openEditModal(task) {
    setActiveSubtask(task);
  }

  // Close the form.
  function closeModal() {
    setActiveSubtask(null);
  }

  // Create a new subtask or update an existing one.
  async function saveSubtask(values) {
    const body = fromTaskForm(values);
    let success;

    if (isEditing) {
      success = await action(
        () => updateTask(activeSubtask, body),
        "Subtask updated",
      );
    } else {
      success = await action(
        () => createSubtask(parent.id, body),
        "Subtask added",
      );
    }

    if (success) {
      closeModal();
    }
  }

  // Delete a subtask.
  function removeSubtask(task) {
    return action(
      () => deleteTask(task),
      "Subtask deleted",
    );
  }

  return (
    <SectionCard
      title={`Subtasks (${subtasks.length})`}
      extra={
        <Button size="small" onClick={openAddModal}>
          Add subtask
        </Button>
      }
      bodyClassName="p-0"
    >
      {/* Empty state */}
      {subtasks.length === 0 && (
        <EmptyState
          title="No subtasks yet"
          description="Break this task into smaller steps."
        />
      )}

      {/* Subtask list */}
      <ul className="m-0 list-none divide-y divide-line p-0">
        {subtasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-wrap items-center gap-3 px-4 py-3"
          >
            {/* Subtask information */}
            <div className="min-w-0 flex-1 basis-48">
              <Link
                to={`/user/tasks/${task.id}`}
                className="text-[13px] font-medium text-ink"
              >
                {task.title}
              </Link>

              <div className="text-xs text-ink-3">
                {task.assignedUser?.name ?? "Unassigned"}
              </div>
            </div>

            {/* Subtask status */}
            <TaskStatusTag status={task.status} />

            {/* Edit subtask */}
            <Button
              type="text"
              size="small"
              onClick={() => openEditModal(task)}
            >
              Edit
            </Button>

            {/* Delete subtask */}
            <Popconfirm
              title="Delete this subtask?"
              okText="Delete"
              onConfirm={() => removeSubtask(task)}
            >
              <Button type="text" size="small" danger>
                Delete
              </Button>
            </Popconfirm>
          </li>
        ))}
      </ul>

      {/* Add/Edit subtask form */}
      <FormModal
        key={activeSubtask?.id ?? "new"}
        open={Boolean(activeSubtask)}
        title={isEditing ? "Edit subtask" : "Add subtask"}
        okText="Save"
        initialValues={initialValues}
        onClose={closeModal}
        onSubmit={saveSubtask}
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[
            {
              required: true,
              whitespace: true,
              message: "Enter a title",
            },
          ]}
        >
          <Input maxLength={200} />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <Input.TextArea rows={3} maxLength={5000} />
        </Form.Item>

        <Form.Item name="status" label="Status">
          <Select options={taskStatusOptions} />
        </Form.Item>

        <Form.Item name="assignedUser" label="Assignee">
          <Select
            allowClear
            placeholder="Unassigned"
            options={toOptions(parent.project.team)}
          />
        </Form.Item>
      </FormModal>
    </SectionCard>
  );
}

export default Subtasks;