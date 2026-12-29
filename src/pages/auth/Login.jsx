import { Alert, Button, Form, Input } from "antd";
import {
  LockOutlined,
  MailOutlined,
  ThunderboltFilled,
} from "@ant-design/icons";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../features/auth/authSlice.js";
import { ROLE_HOME } from "../../features/auth/roles.js";

function Login() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  if (user) return <Navigate to={ROLE_HOME[user.role]} replace />;

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-sm rounded-lg border border-line bg-surface p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-md bg-accent text-white">
            <ThunderboltFilled />
          </div>
          <div>
            <h1 className="m-0 text-lg font-semibold text-ink">Task Manager</h1>
            <p className="m-0 text-xs text-ink-3">Sign in to your account</p>
          </div>
        </div>

        {error && (
          <Alert type="error" showIcon title={error} className="mb-4" />
        )}

        <Form
          layout="vertical"
          requiredMark={false}
          disabled={loading}
          onFinish={(values) => dispatch(login(values))}
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: "Enter your email" }]}
          >
            {/* No normalising: the backend compares email exactly. */}
            <Input
              prefix={<MailOutlined />}
              type="email"
              autoComplete="username"
              autoFocus
            />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Enter your password" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              autoComplete="current-password"
            />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Sign in
          </Button>
        </Form>
      </div>
    </main>
  );
}

export default Login;
