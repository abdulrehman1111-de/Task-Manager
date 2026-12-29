const COLORS = [
  "#7b68ee",
  "#4ea1ff",
  "#3ecf8e",
  "#f5a524",
  "#f31260",
  "#b960f0",
  "#14b8a6",
];

export function colorFor(id = "") {
  const total = [...id].reduce((sum, character) => {
    return sum + character.charCodeAt(0);
  }, 0);

  return COLORS[total % COLORS.length];
}

export function initialsOf(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0][0].toUpperCase();

  const first = words[0][0];
  const last = words[words.length - 1][0];
  return `${first}${last}`.toUpperCase();
}

export function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function formatDateTime(value) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
