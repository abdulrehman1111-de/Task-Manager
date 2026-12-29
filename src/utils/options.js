export const TASK_STATUSES = ["Pending", "In Progress"];

export const taskStatusOptions = TASK_STATUSES.map((value) => ({
  value,
  label: value,
}));

export const withAll = (label, options) => [
  { value: "all", label },
  ...options,
];

export const toOptions = (items) =>
  items.map((item) => ({
    value: item.id,
    label: item.name,
  }));

export const pageSizeOptions = [8, 10, 20].map((number) => ({
  value: number,
  label: `${number} / page`,
}));
