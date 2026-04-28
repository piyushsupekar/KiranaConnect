import { create } from "zustand";

export const useAppStore = create((set) => ({
  fontsLoaded: false,
  language: null,
  role: null,
  user: null,
  store: null,
  selectedStore: null,
  setFontsLoaded: (fontsLoaded) => set({ fontsLoaded }),
  setLanguage: (language) => set({ language }),
  setRole: (role) => set({ role }),
  setUser: (user) => set({ user }),
  setStore: (store) => set({ store }),
  setSelectedStore: (selectedStore) => set({ selectedStore }),
  resetSession: () =>
    set({
      role: null,
      user: null,
      store: null,
      selectedStore: null
    })
}));
