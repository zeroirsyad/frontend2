import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

interface Props {
    children: React.ReactNode;
    requiredRole?: 'user' | 'admin';
}

/**
 * Wraps a route that requires authentication (and optionally a specific role).
 * - Not logged in → redirect to /signin
 * - Wrong role    → redirect to their default home
 * - Loading       → show spinner
 */
const ProtectedRoute: React.FC<Props> = ({ children, requiredRole }) => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#f8f9ff] flex items-center justify-center">
                <Loader2 size={40} className="animate-spin text-[#006948]" />
            </div>
        );
    }

    if (!user) return <Navigate to="/signin" replace />;

    if (requiredRole && user.role !== requiredRole) {
        // Redirect to their correct home
        return <Navigate to={user.role === 'admin' ? '/dashboard' : '/penukaran'} replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
