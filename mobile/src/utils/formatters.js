export function normalizeIndianPhone(value = "") {
  const digits = value.replace(/\D/g, "");
  const tenDigit = digits.length > 10 ? digits.slice(-10) : digits;
  return `+91${tenDigit}`;
}

export function displayIndianPhone(value = "") {
  return value.replace(/^\+91/, "");
}

export function formatDistance(meters = 0) {
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)}km away`;
  return `${Math.round(meters)}m away`;
}

export function formatCurrency(value = 0) {
  return `₹${Number(value || 0).toFixed(0)}`;
}

export function getTimestampMillis(timestamp) {
  if (!timestamp) return Date.now();
  if (typeof timestamp.toMillis === "function") return timestamp.toMillis();
  return new Date(timestamp).getTime();
}
