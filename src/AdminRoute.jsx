import { Navigate, Outlet } from 'react-router';
import { useAuth } from './context/UseAuthContext';

// Rutas que solo puede usar el administrador
function AdminRoute() {
    const { isAdmin, isLoading } = useAuth();

    if (isLoading) {
        return <h1>Cargando...</h1>;
    }

    if (!isAdmin) {
        return <Navigate to="/getallproducts" replace />;
    }

    return <Outlet />;
}

export default AdminRoute;
