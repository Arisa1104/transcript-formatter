export function extractShortName(fullName) {
  const trimmed = fullName.trim();
  if (!trimmed) return "";

  const tokens = trimmed.split(/\s+/);
  return tokens[0];
}

export function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
