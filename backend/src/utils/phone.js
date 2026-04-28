export function normalizeIndianPhone(value = "") {
  const digits = value.replace(/\D/g, "");
  return `+91${digits.length > 10 ? digits.slice(-10) : digits}`;
}

export function displayIndianPhone(value = "") {
  return value.replace(/^\+91/, "");
}
