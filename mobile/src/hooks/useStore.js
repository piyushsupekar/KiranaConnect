import { useEffect, useState } from "react";

import { listenToNearbyStores, listenToStore } from "../services/stores";

export function useNearbyStores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToNearbyStores((nextStores) => {
      setStores(nextStores);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { stores, loading };
}

export function useStore(storeId) {
  const [store, setStore] = useState(null);

  useEffect(() => {
    if (!storeId) return undefined;
    return listenToStore(storeId, setStore);
  }, [storeId]);

  return store;
}
