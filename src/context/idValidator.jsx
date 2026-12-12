import { useParams, Navigate } from 'react-router';
import { useAuth } from './UseAuthContext';

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

// eslint-disable-next-line react-refresh/only-export-components
export const isValidObjectId = (valor) => typeof valor === 'string' && OBJECT_ID_REGEX.test(valor);

//Wrapper para validación de ID
function IdValidator({ paramName = 'id', children }) {
    const { isAdmin } = useAuth();
    const params = useParams();
    const id = params[paramName];

    if (!isValidObjectId(id))
        return <Navigate to={isAdmin ? '/products' : '/getallproducts'} replace />;

    return children;
}

export default IdValidator;
