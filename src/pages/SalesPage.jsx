import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import CartResume from '../components/CartResume';
import AddAddress from '../components/AddAddress';
import AddPayment from '../components/AddPayment';
import { useProducts } from '../context/UseProductContext';
import { useOrders } from '../context/UseOrdersContext';

function SalesPage() {
    const navigate = useNavigate();
    const { address, payment, cart, updateStepOrder, initOrder, stepOrder, clearCart } =
        useProducts();
    const { createOrder } = useOrders();
    //Referencia para evitar que el pedido se envíe dos veces
    const isProcessing = useRef(false);

    const steps = ['Confirmar pedido', 'Método de pago', 'Dirección de envío', 'Finalizar'];

    //Use effect que se ejecuta una sola vez
    //al inicializar el componente
    useEffect(() => {
        if (stepOrder === 0) {
            navigate('/getallproducts');
            return;
        }
        initOrder();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); //Fin de useEffect

    //Función para finalizar una venta
    const finalizingSale = async () => {
        //Verificamos si se está procesando el pedido
        if (isProcessing.current) {
            return;
        }

        isProcessing.current = true;

        //Crear el pedido
        //Por seguridad solo se envían los últimos 4 dígitos de la tarjeta
        let dataPayment;
        if (payment.paymentMethod === 'card') {
            dataPayment = {
                paymentMethod: payment.paymentMethod,
                cardDetails: {
                    cardNumber: payment.cardDetails.cardNumber.replace(/\D/g, '').slice(-4),
                },
                shippingAddress: address,
            };
        } else {
            dataPayment = {
                paymentMethod: payment.paymentMethod,
                userName: payment.userName,
            };
        }

        //Por seguridad NO se envían precios ni totales, ya que podrían ser
        //alterados en la petición; el backend los calcula con los datos de la BD
        const orderData = {
            items: cart.map((item) => ({
                productId: item._id,
                quantity: item.toSell,
            })),
            status: 'received',
            payment: dataPayment,
        };

        //Creamos la orden mandando los datos al api
        const created = await createOrder(orderData);

        //Reset después de un segundo
        setTimeout(() => {
            isProcessing.current = false;
        }, 1000);

        if (!created) {
            //Si el backend rechazó la orden (por ejemplo, sin stock)
            //se conserva el carrito y se regresa al resumen del pedido
            updateStepOrder(1);
            return;
        }

        //Reiniciamos el proceso del pedido al paso 0
        updateStepOrder(0);

        //Vaciamos el carrito
        clearCart();

        //Navegamos hacia el listado de ordenes
        navigate('/orders');
    }; //Fin de finalizingSale

    //Cuando el flujo llega al paso 4 se finaliza la venta.
    //Se ejecuta en un useEffect (y no durante el render) para no modificar
    //el estado del contexto mientras se renderiza el componente
    useEffect(() => {
        if (stepOrder === 4) finalizingSale();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stepOrder]);

    return (
        <div className="w-full max-w-4xl mx-auto p-6">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-8">
                {steps.map((step, index) => (
                    <div key={index} className="flex-1">
                        <div className="relative flex items-center justify-center">
                            <div
                                className={`w-10 h-10 flex items-center justify-center rounded-full text-white z-10 ${
                                    stepOrder >= index + 1 ? 'bg-blue-500' : 'bg-gray-300'
                                }`}
                            >
                                {index + 1}
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`absolute w-full h-1 ${
                                        stepOrder > index + 1 ? 'bg-blue-500' : 'bg-gray-300'
                                    }`}
                                    style={{ left: '50%' }}
                                ></div>
                            )}
                        </div>
                        <div
                            className={`text-center mt-2 text-xs ${
                                stepOrder >= index + 1 ? 'text-blue-500' : 'text-gray-400'
                            }`}
                        >
                            {step}
                        </div>
                    </div>
                ))}
            </div>

            {/* Step Content */}
            <div className="mb-4">
                {stepOrder === 1 && <CartResume />}
                {stepOrder === 2 && <AddPayment />}
                {stepOrder === 3 && <AddAddress />}
                {stepOrder === 4 && (
                    <p className="text-center text-gray-300">Procesando pedido...</p>
                )}
            </div>
        </div>
    );
}

export default SalesPage;
