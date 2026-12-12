import { useState, useEffect, useMemo } from 'react';
import { ProductsContext } from './UseProductContext';
import {
    getProductsRequest,
    createProductRequest,
    deleteProductRequest,
    getProductRequest,
    updateProductRequestNoUpdateImage,
    updateProductRequest,
    getAllProductsRequest,
} from '../api/products';
import { toast } from 'react-toastify';

export const ProductsProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [errors, setErrors] = useState([]);
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState({});
    const [payment, setPayment] = useState({});
    const [stepOrder, setStepOrder] = useState(1);

    //Función para obtener todos los productos de la base de datos
    const getProducts = async () => {
        try {
            const res = await getProductsRequest();
            setProducts(res.data);
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; //Fin de getProducts

    //Función para crear un producto
    const createProduct = async (product) => {
        try {
            await createProductRequest(product);
            getProducts();
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; //Fin de createProduct

    //Función para eliminar un producto
    const deleteProduct = async (id) => {
        try {
            await deleteProductRequest(id);
            getProducts();
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; //Fin de deleteProduct

    //Función para obtener un producto por Id
    const getProductById = async (id) => {
        try {
            const res = await getProductRequest(id);
            return res.data;
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; //Fin de getProductById

    //Función para actualizar un producto SIN CAMBIAR LA IMAGEN
    const updateProductNoUpdateImage = async (id, product) => {
        try {
            const res = await updateProductRequestNoUpdateImage(id, product);
            console.log(res);
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; //Fin de updateProductNoUpdateImage

    //Función para actualizar un producto CON CAMBIO DE IMAGEN
    const updateProduct = async (id, product) => {
        try {
            const res = await updateProductRequest(id, product);
            console.log(res);
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; //Fin de updateProduct

    //Función para obtener todos los productos para la compra (usuarios regulares)
    const getAllProducts = async () => {
        try {
            const res = await getAllProductsRequest();
            setProducts(res.data);
        } catch (error) {
            setErrors(error.response?.data?.message || []);
            console.log(error);
        }
    }; //Fin de getAllProducts

    //UseEffect para borrar los errores
    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        } //Fin de if
    }, [errors]); //Fin de useEffect

    /*************** FUNCIONES PARA EL CARRITO DE COMPRAS ***************/

    //Función para vaciar el carrito de compras y dejar el arreglo vacío
    const clearCart = () => {
        setCart([]);
    }; //Fin de clearCart

    //Función para incrementar la cantidad de productos del carrito
    const incProduct = (idItem) => {
        //Buscamos el item (producto) en el carrito
        const item = cart.find((product) => product._id === idItem);
        //Si no se encuentra el item a actualizar se finaliza la función
        if (!item) return;

        //Comprobamos que el incremento no supere el stock máximo de productos a vender
        if (item.toSell >= item.quantity) {
            //Ya existe el producto en el carrito, validamos que
            //al incrementar (toSell) no se exceda del máximo de stock (quantity)
            toast.warn('Ha alcanzado el máximo de ' + item.quantity + ' productos en stock');
            return;
        }

        //Si no se ha alcanzado el máximo, se incrementa la cantidad
        setCart((prevCart) =>
            prevCart.map((cartItem) =>
                cartItem._id === idItem ? { ...cartItem, toSell: cartItem.toSell + 1 } : cartItem,
            ),
        );
        toast.success('Producto agregado al carrito');
    }; //Fin de incProduct

    //Función para decrementar la cantidad de productos del carrito
    const decProduct = (idItem) => {
        //Buscamos el item (producto) en el carrito
        const item = cart.find((product) => product._id === idItem);

        //Si no se encuentra el item a actualizar se finaliza la función
        if (!item) return;

        //Comprobamos que exista al menos un producto para decrementar
        if (item.toSell > 1) {
            //Ya existe el producto en el carrito, validamos que
            //al decrementar (toSell) no llegue a cero
            setCart((prevCart) =>
                prevCart.map((cartItem) =>
                    cartItem._id === idItem
                        ? { ...cartItem, toSell: cartItem.toSell - 1 }
                        : cartItem,
                ),
            );
        } else {
            //Si es igual a 1, al decrementar a cero, se busca el producto
            //y se elimina del carrito
            setCart((prevCart) => prevCart.filter((product) => product._id !== idItem));
        }
        toast.warn('Producto eliminado al carrito');
    }; //Fin de decProduct

    //Función para remover un item del carrito de compras
    const removeProduct = (idItem) => {
        //Se busca el producto por id en el arreglo
        //y se elimina del carrito
        setCart((prevCart) => prevCart.filter((product) => product._id !== idItem));
        toast.warn('Producto eliminado al carrito');
    }; //Fin de removeProduct

    //Función para agregar un producto al carrito
    const addToCart = (product) => {
        //Buscamos el item (producto) en el carrito
        const existingProduct = cart.find((productCart) => productCart._id === product._id);

        if (existingProduct) {
            // Si el producto ya está en el carrito, incrementa su cantidad
            incProduct(product._id);
            return;
        } else {
            //No existe en el carrito el producto
            // Si no hay stock suficiente, no se agrega
            if (product.quantity < 1) {
                toast.error(`"${product.name}" no tiene stock disponible`);
                return;
            }

            // Si el producto no está en el carrito, se agrega como un nuevo ítem
            // con una unidad para vender (toSell) de 1
            toast.success('Producto agregado al carrito');
            setCart((prevCart) => [...prevCart, { ...product, toSell: 1 }]);
        }
    }; //Fin de addToCart

    //Función para calcular el total de productos del carrito
    const getTotalProducts = useMemo(() => {
        return cart.reduce((total, product) => total + product.toSell, 0);
    }, [cart]); //Fin de getTotalProducts

    //Función para actualizar el estado de la dirección
    const updateAddress = (values) => {
        setAddress(values);
    }; //Fin de updateAddress

    //Función para actualizar el estado de los datos de pago
    const updatePayment = (values) => {
        setPayment(values);
    }; //Fin de updatePayment

    //Función para inicializar un pedido
    const initOrder = () => {
        setAddress({});
        setPayment({});
        setStepOrder(1);
    }; //Fin de initOrder

    //Función para actualizar el paso de estado de un pedido
    const updateStepOrder = (value) => {
        setStepOrder(value);
    }; //Fin de updateStepOrder

    //Función para calcular el total de impuestos 16%
    const calculateIva = (subtotal) => {
        return subtotal * 0.16;
    }; //Fin de calculateIva

    //Función para calcular el total (sin iva - impuestos)
    const calculateSubTotal = useMemo(() => {
        return cart.reduce((total, cartItem) => total + cartItem.price * cartItem.toSell, 0);
    }, [cart]); //Fin de calculateSubTotal

    //Función para calcular el total como la suma del subtotal + iva
    const calculateTotal = useMemo(() => {
        const subTotal = calculateSubTotal;
        const iva = subTotal * 0.16;
        return subTotal + iva;
    }, [calculateSubTotal]); //Fin de calculateTotal

    /*************** FIN DE FUNCIONES PARA EL CARRITO DE COMPRAS ***************/

    return (
        <ProductsContext.Provider
            value={{
                products,
                getProducts,
                createProduct,
                deleteProduct,
                getProductById,
                updateProductNoUpdateImage,
                updateProduct,
                errors,
                getAllProducts,
                cart,
                clearCart,
                incProduct,
                decProduct,
                removeProduct,
                addToCart,
                getTotalProducts,
                address,
                updateAddress,
                payment,
                updatePayment,
                initOrder,
                stepOrder,
                updateStepOrder,
                calculateIva,
                calculateSubTotal,
                calculateTotal,
            }}
        >
            {children}
        </ProductsContext.Provider>
    );
}; //Fin de ProductsProvider
