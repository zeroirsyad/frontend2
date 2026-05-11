import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
    userId: string;
    email: string;
    role: 'user' | 'admin';
}

/**
 * Google OAuth redirect lands here: /auth/success?token=JWT
 * Saves token, decodes role, and redirects accordingly.
 */
const AuthSuccess: React.FC = () => {
    const [searchParams] = useSearchParams();
    const { login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get('token');
        if (!token) {
            navigate('/signin', { replace: true });
            return;
        }
        login(token).then(() => {
            const decoded = jwtDecode<JwtPayload>(token);
            navigate(decoded.role === 'admin' ? '/dashboard' : '/penukaran', { replace: true });
        });
    }, []);

    return (
        <div className="min-h-screen bg-[#f8f9ff] flex flex-col items-center justify-center gap-4 text-[#0b1c30]">
            <Loader2 size={40} className="animate-spin text-[#006948]" />
            <p className="font-medium text-[#3d4a42]">Menyelesaikan login Google...</p>
        </div>
    );
};

export default AuthSuccess;
