import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,

            setUser: (user) => set({ user, isAuthenticated: !!user }),

            logout: () => set({ user: null, isAuthenticated: false }),

            hasRole: (role) => {
                const { user } = get();
                return user?.roles?.some(r => r.name === role) || false;
            },

            hasPermission: (permission) => {
                const { user } = get();
                return user?.permissions?.some(p => p.name === permission) || false;
            },

            hasAnyRole: (roles) => {
                const { user } = get();
                return roles.some(role =>
                    user?.roles?.some(r => r.name === role)
                );
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated
            }),
        }
    )
);
