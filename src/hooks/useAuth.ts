import { useAuthContext } from '../context/AuthContext';
import { authService } from '../services/authService';

export const useAuth = () => {
    const { user, loading, isAuthenticated } = useAuthContext();

    return {
        user,
        loading,
        isAuthenticated,
        login: authService.login,
        signup: authService.signup,
        signInWithGoogle: authService.signInWithGoogle,
        logout: authService.logout,
        getUserProfile: authService.getUserProfile,
    };
};
