import { useProducts } from '../context/UseProductContext';
import { useAuth } from '../context/UseAuthContext';
import { Link } from 'react-router';
import { IoTrashBinSharp, IoPencilSharp, IoBagAddSharp } from 'react-icons/io5';
import Tooltip from '@mui/material/Tooltip';

function ProductCard({ product }) {
    const { deleteProduct, addToCart } = useProducts();
    const { isAdmin } = useAuth();

    return (
        <div className="bg-zinc-800 max-w-md w-full p-10 rounded-sm">
            <header className="flex justify-between">
                <h1 className="text-2xl font-bold">{product.name}</h1>
            </header>
            {isAdmin ? (
                <div className="flex gap-x-2 justify-end border-b-2 border-b-slate-200 my-2 py-2">
                    <Tooltip title="Eliminar">
                        <button
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                            onClick={() => {
                                deleteProduct(product._id);
                            }}
                        >
                            <IoTrashBinSharp />
                        </button>
                    </Tooltip>
                    <Tooltip title="Actualizar">
                        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm">
                            <Link to={'/products/' + product._id}>
                                <IoPencilSharp />
                            </Link>
                        </button>
                    </Tooltip>
                </div>
            ) : (
                <div className="flex items-center justify-end px-4 pt-2">
                    <Tooltip title="Agregar al carrito">
                        <button
                            type="button"
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm"
                            onClick={() => addToCart(product)}
                        >
                            <IoBagAddSharp size={20} />
                        </button>
                    </Tooltip>
                </div>
            )}
            <div className="flex justify-center">
                <img
                    src={product.image}
                    alt="Imagen de producto"
                    width={200}
                    height={200}
                    className="max-h-[200px] object-contain flex my-2 py-2"
                />
            </div>
            <div className="flex">
                <p className="text-slate-300 my-2 flex">
                    <span>Precio: {product.price} </span>
                </p>
            </div>
            <div className="flex">
                <p className="text-slate-300 my-2 flex">
                    <span>Cantidad: {product.quantity} </span>
                </p>
            </div>
        </div>
    );
}

export default ProductCard;
