import * as Location from "expo-location";

export async function getCurrentLocation() {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== "granted") {
    throw new Error("Location permission is required.");
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced
  });

  const [address] = await Location.reverseGeocodeAsync(position.coords);
  return {
    lat: position.coords.latitude,
    lng: position.coords.longitude,
    address: address
      ? `${address.name || ""} ${address.street || ""}, ${address.city || ""}`.trim()
      : ""
  };
}
