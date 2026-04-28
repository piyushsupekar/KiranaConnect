export function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(String(phone || "").replace(/\D/g, ""));
}

export function validateUpi(upiId) {
  return /^[\w.-]+@[\w.-]+$/.test(String(upiId || "").trim());
}

export function required(value) {
  return String(value || "").trim().length > 0;
}

export function parseOrderItems(orderText) {
  return String(orderText || "")
    .split(/,|\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((name) => ({ name, available: true, price: 0 }));
}
