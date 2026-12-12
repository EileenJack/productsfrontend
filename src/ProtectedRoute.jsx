import { Navigate, Outlet } from 'react-router';
import { useAuth } from './context/UseAuthContext';

function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();

    console.log('IsLoading: ', isLoading);
    console.log('IsAuthenticated: ', isAuthenticated);

    if (isLoading) {
        return <h1>Cargando...</h1>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
