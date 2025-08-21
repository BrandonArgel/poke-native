import { create } from "zustand";

import { UserDetailsType } from "@/utils/types/db/UserType";

interface AuthStoreState {
  authData: UserDetailsType | null;
  setAuthData: (data: UserDetailsType) => void;
  clearAuthData: () => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  authData: null,
  setAuthData: (data) => set({ authData: data }),
  clearAuthData: () => set({ authData: null }),
}));
