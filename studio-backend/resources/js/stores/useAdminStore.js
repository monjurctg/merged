import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAdminStore = create(
    persist(
        (set) => ({
            // UI State
            sidebarCollapsed: false,
            theme: 'light',

            // Notifications
            toasts: [],

            // Loading states
            isLoading: false,

            // Actions
            toggleSidebar: () => set((state) => ({
                sidebarCollapsed: !state.sidebarCollapsed
            })),

            setSidebarCollapsed: (collapsed) => set({
                sidebarCollapsed: collapsed
            }),

            toggleTheme: () => set((state) => {
                const newTheme = state.theme === 'light' ? 'dark' : 'light';
                document.documentElement.classList.toggle('dark', newTheme === 'dark');
                return { theme: newTheme };
            }),

            setTheme: (theme) => {
                document.documentElement.classList.toggle('dark', theme === 'dark');
                set({ theme });
            },

            addToast: (toast) => set((state) => ({
                toasts: [...state.toasts, { id: Date.now(), ...toast }]
            })),

            removeToast: (id) => set((state) => ({
                toasts: state.toasts.filter(t => t.id !== id)
            })),

            setLoading: (isLoading) => set({ isLoading }),
        }),
        {
            name: 'admin-storage',
            partialize: (state) => ({
                sidebarCollapsed: state.sidebarCollapsed,
                theme: state.theme
            }),
        }
    )
);
