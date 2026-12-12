import { useAuth } from '../context/UseAuthContext';
import NavbarAdmin from './NavbarAdmin';
import NavbarUser from './NavbarUser';
import { Link } from 'react-router';
import { IoPersonAdd, IoLogIn } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';

function Navbar() {
    const { isAuthenticated, isAdmin } = useAuth();

    if (isAuthenticated && isAdmin) {
        return <NavbarAdmin />;
    } else if (isAuthenticated) {
        return <NavbarUser />;
    }

    return (
        <nav className="bg-zinc-700 my-3 flex justify-between items-center py-5 px-10 rounded-lg">
            <Link to="/">
                <h1 className="text-2xl font-bold">Productos</h1>
            </Link>

            <ul className="flex gap-x-2">
                <li>
                    <Tooltip title="Iniciar sesión">
                        <Link to="/login" className="bg-zinc-500 rounded-sm">
                            <IoLogIn size={40} />
                        </Link>
                    </Tooltip>
                </li>
                <li>
                    <Tooltip title="Registrar">
                        <Link to="/register" className="bg-zinc-500 rounded-sm">
                            <IoPersonAdd size={40} />
                        </Link>
                    </Tooltip>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
