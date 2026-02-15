import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
export const useAuth = () => {
    const { user, token, isLoading, error, loadUser } = useAuthStore();
    useEffect(() => {
        loadUser();
    }, []);
    return {
        user,
        token,
        isLoading,
        error,
        isAuthenticated: !!token,
    };
};
