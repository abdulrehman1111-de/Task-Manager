import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { App, Avatar, Button, Form, Input } from "antd";
import PageHeader from "../../components/layout/PageHeader.jsx";
import SectionCard from "../../components/common/SectionCard.jsx";
import { profileUpdated } from "../../features/auth/authSlice.js";
import { updateMyProfile } from "../../services/userService.js";
import { colorFor, formatDate, initialsOf } from "../../utils/format.js";

function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const { message } = App.useApp();
  const [saving, setSaving] = useState(false);

  const submit = async ({ name, email }) => {
    setSaving(true);

    try {
      const updated = await updateMyProfile({ name, email });
      dispatch(profileUpdated(updated));
      message.success("Profile updated");
    } catch (error) {
      message.error(error.userMessage ?? error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Profile"
        description="View and update your account details."
        breadcrumbs={[user.role === "Admin" ? "Admin" : "Workspace", "Profile"]}
      />

      <SectionCard title="Your details" className="max-w-xl">
        <div className="mb-4 flex items-center gap-3">
          <Avatar size={48} style={{ backgroundColor: colorFor(user._id) }}>
            {initialsOf(user.name)}
          </Avatar>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-ink">{user.name}</div>
            <div className="truncate text-xs text-ink-3">{user.email}</div>
          </div>
        </div>

        <Form
          layout="vertical"
          initialValues={{ name: user.name, email: user.email }}
          onFinish={submit}
          disabled={saving}
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[
              { required: true, whitespace: true, message: "Enter your name" },
            ]}
          >
            <Input maxLength={100} />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Role">
            <Input value={user.role} disabled />
          </Form.Item>

          <Form.Item label="Joined">
            <Input value={formatDate(user.createdAt)} disabled />
          </Form.Item>

          <Button type="primary" htmlType="submit" loading={saving}>
            Save changes
          </Button>
        </Form>
      </SectionCard>
    </>
  );
}

export default Profile;
