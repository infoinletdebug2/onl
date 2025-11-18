import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ReactNode } from 'react';

interface RoleGuardProps {
  children: ReactNode;
  requiredRoles: string[];
}

export default function RoleGuard({ children, requiredRoles }: RoleGuardProps) {
  const { user } = useAuth();

  // If no roles specified, allow access
  if (!requiredRoles || requiredRoles.length === 0) {
    return <>{children}</>;
  }

  // Check if user has one of the required roles
  const userRole = user?.appMetadata?.role || user?.metadata?.role || 'customer';

  if (!requiredRoles.includes(userRole)) {
    // Redirect to appropriate page based on user's actual role
    if (userRole === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
