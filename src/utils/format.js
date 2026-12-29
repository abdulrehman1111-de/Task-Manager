const COLORS = [
  "#7b68ee",
  "#4ea1ff",
  "#3ecf8e",
  "#f5a524",
  "#f31260",
  "#b960f0",
  "#14b8a6",
];

// Give each ID a consistent colour.
export function colorFor(id = "") {
  let total = 0;

  for (const character of id) {
    total += character.charCodeAt(0);
  }

  return COLORS[total % COLORS.length];
}

// Get the first and last initials of a name.
export function initialsOf(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return "?";
  }

  if (words.length === 1) {
    return words[0][0].toUpperCase();
  }

  const firstInitial = words[0][0];
  const lastInitial = words[words.length - 1][0];

  return `${firstInitial}${lastInitial}`.toUpperCase();
}

// Format a date.
export function formatDate(value) {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

// Format a date and time.
export function formatDateTime(value) {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}