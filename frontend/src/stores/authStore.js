import { create } from 'zustand';
import { authService } from '../services/authService';
export const useAuthStore = create((set) => ({
    user: null,
    token: null,
    isLoading: false,
    error: null,
    register: async (userData) => {
        try {
            set({ isLoading: true, error: null });
            const response = await authService.register(userData);
            set({
                user: response.user,
                token: response.token,
                isLoading: false,
            });
        }
        catch (error) {
            set({
                error: error.response?.data?.message || 'Registration failed',
                isLoading: false,
            });
            throw error;
        }
    },
    login: async (email, password) => {
        try {
            set({ isLoading: true, error: null });
            const response = await authService.login(email, password);
            set({
                user: response.user,
                token: response.token,
                isLoading: false,
            });
        }
        catch (error) {
            set({
                error: error.response?.data?.message || 'Login failed',
                isLoading: false,
            });
            throw error;
        }
    },
    logout: () => {
        authService.logout();
        set({ user: null, token: null });
    },
    loadUser: () => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        if (token && user) {
            set({ token, user: JSON.parse(user) });
        }
    },
}));
