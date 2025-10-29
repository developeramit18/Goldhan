import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      loginToken: null,

      setLoginToken: (token) => set({ loginToken: token }),

      removeLoginToken: () => set({ loginToken: null }),
    }),
    {
      name: "auth-storage",
      getStorage: () => localStorage,
    }
  )
);

export default useAuthStore;
