import { Button, Result, Spin } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { logout, restoreSession } from "../../features/auth/authSlice.js";

// Holds back every route until the stored session has been checked.
function SessionGate({ children }) {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  if (status === "checking") {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        role="status"
        aria-label="Checking your session"
      >
        <Spin size="large" />
      </div>
    );
  }

  if (status === "unreachable") {
    return (
      <Result
        status="warning"
        title="Could not verify your session"
        subTitle={error}
        extra={[
          <Button
            key="retry"
            type="primary"
            onClick={() => dispatch(restoreSession())}
          >
            Retry
          </Button>,
          <Button key="out" onClick={() => dispatch(logout())}>
            Sign out
          </Button>,
        ]}
      />
    );
  }

  return children;
}

export default SessionGate;
