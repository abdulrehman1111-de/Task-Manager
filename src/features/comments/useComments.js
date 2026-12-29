import { useCallback, useEffect, useMemo, useState } from "react";
import { App } from "antd";
import { useSelector } from "react-redux";
import { listComments } from "../../services/commentService.js";

export function useComments(taskId) {
  const { message } = App.useApp();
  const account = useSelector((state) => state.auth.user);
  const users = useSelector((state) => state.workspace.users);

  const accountId = account?._id == null ? null : String(account._id);
  const accountName = account?.name ?? "";
  const accountRole = account?.role ?? null;

  const people = useMemo(() => {
    if (accountRole === "Admin") return users;

    if (accountId) {
      return [{ id: accountId, name: accountName }];
    }

    return [];
  }, [accountId, accountName, accountRole, users]);

  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState("loading");

  // Used by retry and after creating, editing or deleting a comment.
  const refresh = useCallback(async () => {
    try {
      const data = await listComments(taskId, people);
      setComments(data);
      setStatus("ready");
    } catch {
      setStatus("failed");
    }
  }, [taskId, people]);

  // Load comments when the task or available user directory changes.
  useEffect(() => {
    let current = true;

    listComments(taskId, people).then(
      (data) => {
        if (!current) return;
        setComments(data);
        setStatus("ready");
      },
      () => {
        if (current) setStatus("failed");
      },
    );

    return () => {
      current = false;
    };
  }, [taskId, people]);

  const retry = useCallback(() => {
    setStatus("loading");
    return refresh();
  }, [refresh]);

  const change = async (request) => {
    try {
      await request();
      return true;
    } catch (error) {
      message.error(error.userMessage ?? error.message);
      return false;
    } finally {
      await refresh();
    }
  };

  return { comments, status, change, retry };
}
