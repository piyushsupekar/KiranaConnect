import { useCallback, useEffect, useState } from "react";

import { getCurrentLocation } from "../services/maps";

export function useLocation() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshLocation = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const nextLocation = await getCurrentLocation();
      setLocation(nextLocation);
      return nextLocation;
    } catch (currentError) {
      setError(currentError.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshLocation();
  }, [refreshLocation]);

  return { location, loading, error, refreshLocation };
}
