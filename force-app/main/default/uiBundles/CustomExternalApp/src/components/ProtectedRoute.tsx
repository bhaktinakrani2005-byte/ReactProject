import { Navigate } from 'react-router';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  const contactId = sessionStorage.getItem('contactId');

  if (!isLoggedIn || !contactId) {
    return <Navigate to="/contact-login" replace />;
  }

  return <>{children}</>;
}