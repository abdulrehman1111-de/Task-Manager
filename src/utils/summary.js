export function summarizeStatuses(tasks) {
  const pending = tasks.filter((task) => task.status === "Pending").length;
  const inProgress = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;

  const percent = (count) =>
    tasks.length ? Math.round((count / tasks.length) * 100) : 0;

  return {
    total: tasks.length,
    segments: [
      {
        key: "pending",
        label: "Pending",
        count: pending,
        percent: percent(pending),
        tone: "warning",
      },
      {
        key: "in_progress",
        label: "In Progress",
        count: inProgress,
        percent: percent(inProgress),
        tone: "info",
      },
    ],
  };
}
