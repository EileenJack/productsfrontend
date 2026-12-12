import {
    IoReceiptOutline,
    IoCartOutline,
    IoRocketOutline,
    IoStorefrontOutline,
    IoTrashBinOutline,
} from 'react-icons/io5';
import OrderInfo from './OrderInfo';
import ShippingInfo from './ShippingInfo';
import CartInfo from './CartInfo';
import PaymentInfo from './PaymentInfo';
import { useState } from 'react';
import { useOrders } from '../context/UseOrdersContext';
import ToolTip from '@mui/material/Tooltip';
import { MdOutlineCancel } from 'react-icons/md';
import ConfirmModal from './ConfirmModal';
import { useAuth } from '../context/UseAuthContext';

function OrderCard({ order }) {
    const [activeTab, setActiveTab] = useState('info');
    const { updateStatusOrder, deleteOrder } = useOrders();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { isAdmin } = useAuth();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    if (!order) {
        return <div>No hay datos para la orden</div>;
    }

    const tabs = [
        {
            label: 'Información del pedido',
            value: 'info',
            icon: <IoReceiptOutline size={20} className="mr-2" />,
            content: (
                <OrderInfo
                    id={order._id}
                    quantity={order.totalProducts}
                    subtotal={order.subTotal}
                    iva={order.iva}
                    total={order.total}
                    status={order.status}
                    orderDate={order.createdAt}
                />
            ),
        },
        {
            label: 'Productos del pedido',
            value: 'items',
            icon: <IoCartOutline size={20} className="mr-2" />,
            content: <CartInfo cart={order.items} />,
        },
        {
            label: 'Detalles de pago',
            value: 'payment',
            icon: <IoStorefrontOutline size={20} className="mr-2" />,
            content: (
                <PaymentInfo
                    method={order.payment.paymentMethod}
                    cardDetails={order.payment.cardDetails}
                    userName={order.payment.userName}
                />
            ),
        },
    ]; //Fin de array tabs

    //Los datos de envío solo existen para pagos con tarjeta
    if (order.payment.paymentMethod === 'card') {
        const orderDetails = {
            label: 'Datos de envío',
            value: 'shipping',
            icon: <IoRocketOutline size={20} className="mr-2" />,
            content: (
                <ShippingInfo
                    name={order.payment.shippingAddress?.name}
                    address={order.payment.shippingAddress?.address}
                    phone={order.payment.shippingAddress?.phone}
                />
            ),
        };
        tabs.push(orderDetails);
    } //Fin de if

    //Función para cancelar una orden
    const cancellOrder = (orderId) => {
        setIsModalOpen(false);
        updateStatusOrder(orderId, { status: 'cancelled' });
    }; //Fin de cancellOrder

    //Función para eliminar una orden (solo si está cancelada)
    const handleDeleteOrder = (orderId) => {
        if (order.status === 'cancelled') {
            setIsDeleteModalOpen(false);
            deleteOrder(orderId);
        }
    }; //Fin de handleDeleteOrder

    //Solo se pueden cancelar órdenes que no estén canceladas ni entregadas
    const canCancel = order.status !== 'cancelled' && order.status !== 'delivered';

    return (
        <div className="w-full min-w-0 grow bg-white shadow-md rounded-lg overflow-hidden">
            <div className="border-b border-gray-200">
                <div className="flex justify-around items-center m-2">
                    <div>
                        <h2 className="text-xl sm:text-sm font-semibold p-2 text-blue-700 text-center">
                            Información del pedido
                        </h2>
                    </div>
                    <div className="flex">
                        {canCancel && (
                            <ToolTip title="Cancelar Orden">
                                <button
                                    className="bg-red-400 hover:bg-red-500 text-white p-2 rounded-lg text-sm"
                                    onClick={() => {
                                        setIsModalOpen(true);
                                    }}
                                >
                                    <MdOutlineCancel size={20} />
                                </button>
                            </ToolTip>
                        )}
                        <ConfirmModal
                            isOpen={isModalOpen}
                            onClose={() => setIsModalOpen(false)}
                            onConfirm={() => cancellOrder(order._id)}
                            title={'Cancelar Pedido'}
                            text={
                                '¿Estás seguro que deseas cancelar este pedido? Esta acción no se puede deshacer'
                            }
                            btnAccept={'Confirmar'}
                            btnCancel={'Cancelar'}
                        />
                        {isAdmin && order.status === 'cancelled' && (
                            <ToolTip title="Eliminar orden">
                                <button
                                    className="bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-lg text-sm m-1"
                                    onClick={() => {
                                        setIsDeleteModalOpen(true);
                                    }}
                                >
                                    <IoTrashBinOutline size={20} />
                                </button>
                            </ToolTip>
                        )}
                        <ConfirmModal
                            isOpen={isDeleteModalOpen}
                            onClose={() => setIsDeleteModalOpen(false)}
                            onConfirm={() => handleDeleteOrder(order._id)}
                            title={'Eliminar Orden'}
                            text={
                                '¿Estás seguro que deseas eliminar esta orden? Esta acción no se puede deshacer'
                            }
                            btnAccept={'Eliminar'}
                            btnCancel={'Cancelar'}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 border-b">
                    {tabs.map(({ label, value, icon }) => (
                        <button
                            key={value}
                            onClick={() => setActiveTab(value)}
                            className={`min-w-0 flex flex-col items-center justify-center gap-1
                                px-1 sm:px-2 py-2 text-[11px] sm:text-xs font-medium text-center leading-tight
                                ${
                                    activeTab === value
                                        ? 'border-b-2 border-blue-500 text-blue-600'
                                        : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            {icon} {label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="p-0">{tabs.find((tab) => tab.value === activeTab)?.content}</div>
        </div>
    );
}

export default OrderCard;
