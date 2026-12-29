import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Alert, App, Button, ConfigProvider, Result, Spin } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice.js";
import { loadWorkspace } from "../../features/workspace/workspaceSlice.js";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import { shellConfig } from "../../config/navigation.js";
import { colorFor, initialsOf } from "../../utils/format.js";
import { getAntdTheme } from "../../styles/theme.js";

// Loading, error and empty-handling shared by every signed-in page.
function PageContent({ onRetry }) {
  const { loaded, error } = useSelector((state) => state.workspace);

  if (!loaded && error) {
    return (
      <Result
        status="warning"
        title="Could not load your data"
        subTitle={error}
        extra={
          <Button type="primary" onClick={onRetry}>
            Retry
          </Button>
        }
      />
    );
  }
  if (!loaded) {
    return (
      <div
        className="flex justify-center py-24"
        role="status"
        aria-label="Loading"
      >
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
      {error && (
        <Alert
          type="warning"
          showIcon
          className="mb-4"
          title={`Showing earlier data. ${error}`}
          action={
            <Button size="small" onClick={onRetry}>
              Retry
            </Button>
          }
        />
      )}
      <Outlet />
    </>
  );
}

// variant: 'user' | 'admin' — switches nav and accent color.
function AppShell({ variant = "user" }) {
  const account = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 900);

  const user = {
    name: account.name,
    role: account.role,
    initials: initialsOf(account.name),
    color: colorFor(account._id),
  };
  const config = { ...shellConfig[variant], user };
  const reload = () => dispatch(loadWorkspace(account.role));

  // Fetch on entry and on each page change, so other people's edits appear.
  useEffect(() => {
    dispatch(loadWorkspace(account.role));
  }, [dispatch, account.role, pathname]);

  return (
    <ConfigProvider theme={getAntdTheme(variant)}>
      <App component={false}>
        <div
          data-variant={variant}
          className="flex h-screen overflow-hidden bg-canvas text-ink"
        >
          <Sidebar
            config={config}
            collapsed={collapsed}
            onToggle={() => setCollapsed((v) => !v)}
            onLogout={() => dispatch(logout())}
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar variant={variant} />
            <main className="scroll-thin flex-1 overflow-y-auto">
              <div className="mx-auto w-full max-w-400 p-4 md:p-6">
                <PageContent onRetry={reload} />
              </div>
            </main>
          </div>
        </div>
      </App>
    </ConfigProvider>
  );
}

export default AppShell;
