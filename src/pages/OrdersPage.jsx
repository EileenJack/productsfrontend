import OrderCard from '../components/OrderCard';
import { useEffect } from 'react';
import { useOrders } from '../context/UseOrdersContext';

function OrdersPage() {
    const { getOrders, orders } = useOrders();

    useEffect(() => {
        getOrders();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (orders.length === 0) return <h1>No hay ordenes para listar</h1>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {orders.map((order) => (
                <OrderCard order={order} key={order._id} />
            ))}
        </div>
    );
}

export default OrdersPage;
