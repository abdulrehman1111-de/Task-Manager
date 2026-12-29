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
import { taskStatusOptions, toOptions } from "../../utils/options.js";

function Subtasks({ parent }) {
  const myId = useSelector((state) => state.auth.user._id);
  const { tasks } = useWorkspace();
  const action = useAction();
  const [editing, setEditing] = useState(null);

  const subtasks = tasks.filter((task) => task.parentTask === parent.id);

  const initialValues = editing?.id
    ? {
        title: editing.title,
        description: editing.description,
        status: editing.status,
        assignedUser: editing.assignedUser?.id,
      }
    : { status: "Pending", assignedUser: myId };

  const submit = async (values) => {
    const body = fromTaskForm(values);

    const ok = editing.id
      ? await action(() => updateTask(editing, body), "Subtask updated")
      : await action(() => createSubtask(parent.id, body), "Subtask added");

    if (ok) setEditing(null);
  };

  return (
    <SectionCard
      title={`Subtasks (${subtasks.length})`}
      extra={
        <Button size="small" onClick={() => setEditing({})}>
          Add subtask
        </Button>
      }
      bodyClassName="p-0"
    >
      {!subtasks.length && (
        <EmptyState
          title="No subtasks yet"
          description="Break this task into smaller steps."
        />
      )}

      <ul className="m-0 list-none divide-y divide-line p-0">
        {subtasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-wrap items-center gap-3 px-4 py-3"
          >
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

            <TaskStatusTag status={task.status} />
            <Button type="text" size="small" onClick={() => setEditing(task)}>
              Edit
            </Button>

            <Popconfirm
              title="Delete this subtask?"
              okText="Delete"
              onConfirm={() =>
                action(() => deleteTask(task), "Subtask deleted")
              }
            >
              <Button type="text" size="small" danger>
                Delete
              </Button>
            </Popconfirm>
          </li>
        ))}
      </ul>

      <FormModal
        key={editing?.id ?? "new"}
        open={Boolean(editing)}
        title={editing?.id ? "Edit subtask" : "Add subtask"}
        okText="Save"
        initialValues={initialValues}
        onClose={() => setEditing(null)}
        onSubmit={submit}
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[
            { required: true, whitespace: true, message: "Enter a title" },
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
