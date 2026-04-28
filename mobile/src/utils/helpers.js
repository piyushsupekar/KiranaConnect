export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function isStoreOpen(store) {
  if (!store?.isOnline) return false;
  if (store?.isBusy) return false;
  return true;
}
