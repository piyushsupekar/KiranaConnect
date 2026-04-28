import { useEffect, useState } from "react";

import { subscribeToAuth } from "../services/auth";
import { useAppStore } from "../store/useAppStore";

export function useAuth() {
  const [initializing, setInitializing] = useState(true);
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((firebaseUser) => {
      setUser(firebaseUser);
      setInitializing(false);
    });

    return unsubscribe;
  }, [setUser]);

  return { user, initializing };
}
