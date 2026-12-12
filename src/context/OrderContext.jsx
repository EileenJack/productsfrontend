import { useState, useEffect } from 'react';
import { OrderContext } from './UseOrdersContext';
import { useAuth } from './UseAuthContext';
import {
    createOrderRequest,
    updateStatusOrderRequest,
    getOrdersRequest,
    getUserOrderRequest,
    getOrderByIdRequest,
    deleteOrderRequest,
} from '../api/orders';
import { toast } from 'react-toastify';

//Obtiene el mensaje de error que envía el backend
const getErrorMessage = (error) => error.response?.data?.message || ['Error de conexión'];

export const OrdersProvider = ({ children }) => {
    const { isAdmin } = useAuth();
    const [orders, setOrders] = useState([]);
    const [errors, setErrors] = useState([]);

    //Use effect que vacía el arreglo de errores pasados 5 segundos
    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        } //Fin de if
    }, [errors]); //Fin de useEffect

    //Función para obtener todas las ordenes de la base de datos
    const getOrders = async () => {
        try {
            let res = [];
            if (isAdmin) res = await getOrdersRequest();
            else res = await getUserOrderRequest();
            setOrders(res.data);
        } catch (error) {
            toast.error('Error al obtener las ordenes');
            setErrors(getErrorMessage(error));
        }
    }; //Fin de getOrders

    //Función para crear una orden
    //Regresa true si la orden se creó correctamente
    const createOrder = async (order) => {
        try {
            await createOrderRequest(order);
            await getOrders();
            toast.success('Orden creada correctamente');
            return true;
        } catch (error) {
            //Se muestra el motivo enviado por el backend (por ejemplo, falta de stock)
            const messages = getErrorMessage(error);
            toast.error('Error al crear una orden: ' + messages[0]);
            setErrors(messages);
            return false;
        }
    }; //Fin de createOrder

    //Función para actualizar el status de una orden
    const updateStatusOrder = async (id, status) => {
        try {
            await updateStatusOrderRequest(id, status);
            await getOrders();
            toast.success('Status de orden actualizado correctamente a ' + status.status);
        } catch (error) {
            toast.error('Error al actualizar el status de una orden');
            setErrors(getErrorMessage(error));
        }
    }; //Fin de updateStatusOrder

    //Función para obtener una orden por id
    const getOrderById = async (id) => {
        try {
            const res = await getOrderByIdRequest(id);
            return res.data;
        } catch (error) {
            toast.error('Error al obtener la orden');
            setErrors(getErrorMessage(error));
        }
    }; //Fin de getOrderById

    //Función para eliminar una orden
    const deleteOrder = async (id) => {
        try {
            await deleteOrderRequest(id);
            await getOrders();
            toast.success('Orden eliminada correctamente');
        } catch (error) {
            toast.error('Error al eliminar la orden');
            setErrors(getErrorMessage(error));
        }
    }; //Fin de deleteOrder

    return (
        <OrderContext.Provider
            value={{
                orders,
                errors,
                getOrders,
                createOrder,
                updateStatusOrder,
                getOrderById,
                deleteOrder,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
}; //Fin de OrdersProvider
