import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/UseAuthContext';
import {
    IoPerson,
    IoLogOutOutline,
    IoChevronDownSharp,
    IoReceiptOutline,
    IoBagOutline,
    IoCartOutline,
} from 'react-icons/io5';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import Tooltip from '@mui/material/Tooltip';
import { useProducts } from '../context/UseProductContext';

function NavbarUser() {
    const { user, logOut } = useAuth();
    const { getTotalProducts } = useProducts();
    const navigate = useNavigate();

    return (
        <nav className="bg-zinc-700 my-3 flex justify-between py-5 px-10 rounded-lg">
            <Link to="/getallproducts">
                <h1 className="text-2xl font-bold">Productos</h1>
            </Link>

            <ul className="flex gap-x-2 items-center">
                <li>
                    <Menu>
                        <MenuButton className="inline-flex items-center gap-2 rounded-md bg-zinc-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-zinc-600 data-[open]:bg-zinc-600 data-[focus]:outline-1 data-[focus]:outline-white">
                            Productos
                            <IoChevronDownSharp className="size-4 fill-white/60" />
                        </MenuButton>

                        <MenuItems
                            transition
                            anchor="bottom end"
                            className="w-52 origin-top-right rounded-xl border border-white/5 bg-zinc-700 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:var(--spacing-1)] focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
                        >
                            <MenuItem>
                                <button
                                    onClick={() => navigate('/getallproducts')}
                                    className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-[focus]:bg-white/10"
                                >
                                    <IoBagOutline className="size-4 fill-white/30" />
                                    Listar
                                </button>
                            </MenuItem>

                            <MenuItem>
                                <button
                                    onClick={() => navigate('/orders')}
                                    className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-[focus]:bg-white/10"
                                >
                                    <IoReceiptOutline className="size-4 fill-white/30" />
                                    Pedidos
                                </button>
                            </MenuItem>

                            <div className="my-1 h-1 bg-zinc-800" />

                            <MenuItem>
                                <Link to="/" onClick={() => logOut()}>
                                    <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-[focus]:bg-white/10">
                                        <IoLogOutOutline className="size-4 fill-white/30" />
                                        Salir
                                    </button>
                                </Link>
                            </MenuItem>
                        </MenuItems>
                    </Menu>
                </li>
                <li>
                    <div className="relative">
                        <Tooltip title="Carrito de compras" placement="bottom">
                            <Link
                                to="/cart"
                                className="flex bg-zinc-700 hover:bg-zinc-800 text-white font-semibold rounded"
                            >
                                <IoCartOutline size={30} className="align-top m-2" />
                            </Link>
                        </Tooltip>
                        {getTotalProducts > 0 && (
                            <span className="absolute -top-2 -right-4 inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white bg-yellow-400 rounded-full transform translate-x-1/4">
                                {getTotalProducts}
                            </span>
                        )}
                    </div>
                </li>
                <li className="ml-2 flex items-center">
                    <IoPerson size={30} />
                    {user.username}
                </li>
            </ul>
        </nav>
    );
}

export default NavbarUser;
