import { useForm } from 'react-hook-form';
import { useProducts } from '../context/UseProductContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { paymentSchema } from '../schemas/paymentSchema';
import { IoCardOutline, IoPersonOutline } from 'react-icons/io5';
import { BsCalendar2Date } from 'react-icons/bs';
import { FaCcMastercard } from 'react-icons/fa6';
import { GrFormNextLink, GrFormPreviousLink } from 'react-icons/gr';
import Tooltip from '@mui/material/Tooltip';
import { useAuth } from '../context/UseAuthContext';
import { useState } from 'react';
import ConfirmModal from './ConfirmModal';

function AddPayment() {
    const { user } = useAuth();
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
        trigger,
    } = useForm({
        resolver: zodResolver(paymentSchema),
        defaultValues: {
            paymentMethod: 'pickup',
            userName: user?.username || '',
        },
    });
    const { updatePayment, updateStepOrder } = useProducts();
    const [paymentType, setPaymentType] = useState('pickup');
    const [isModalOpen, setIsModalOpen] = useState(false);

    //Observar método de pago para detectar cambios
    const paymentMethod = watch('paymentMethod');
    const cardNumber = watch('cardNumber');
    const expirationDate = watch('expirationDate');

    const handlePaymentMethodChange = (method) => {
        if (method === 'card') {
            setValue('paymentMethod', 'card');
            setPaymentType('card');
        } else {
            setValue('paymentMethod', 'pickup');
            setPaymentType('pickup');
        }
    }; //Fin de handlePaymentMethodChange

    //Función para guardar los datos del pago al hacer click
    //en el botón
    const onSubmit = (data) => {
        setIsModalOpen(false);
        if (paymentType === 'card') {
            updatePayment({
                paymentMethod,
                cardDetails: {
                    cardName: data.cardName,
                    cardNumber: data.cardNumber,
                    expirationDate: data.expirationDate,
                    ccv: data.ccv,
                },
            });
            //Con tarjeta se pasa al paso 3 para capturar la dirección de envío
            updateStepOrder(3);
        } else {
            updatePayment({ paymentMethod, userName: data.userName });
            //Recoger en tienda no necesita dirección, se finaliza el pedido
            updateStepOrder(4);
        }
    }; //Fin de onSubmit

    //Función para regresar al paso 1 y revisar la orden
    const reviewConfirm = () => {
        updateStepOrder(1);
    }; //Fin de reviewConfirm

    //Función para formato de la tarjeta quitando
    //espacios y aceptando solamente dígitos
    const formatCardNumber = (value) => {
        const digits = value.replace(/\D/g, '');
        const groups = digits.match(/.{1,4}/g);
        return groups ? groups.join(' ').slice(0, 19) : '';
    }; //Fin de formatCardNumber

    //Función para convertir la fecha en formato mm/yy
    const handleDateChange = (e) => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 4);
        const formatted = val.length >= 3 ? val.slice(0, 2) + '/' + val.slice(2) : val;
        setValue('expirationDate', formatted);
        trigger('expirationDate'); //Lanza la validación de zod
    }; //Fin de handleDateChange

    //Función para controlar el cambio de número de tarjeta y validarlo
    //Además de usar la función formatCardNumber para separar
    //los caracteres en grupos de 4
    const handleCardNumberChange = (e) => {
        const inputValue = e.target.value;

        const formatted = formatCardNumber(inputValue);
        setValue('cardNumber', formatted);

        trigger('cardNumber');
    }; //Fin de handleCardNumberChange

    return (
        <div className="w-full border-t border-gray-500 mt-4">
            <div className="bg-zinc-800 p-5 rounded-md w-full pb-2">
                <h1 className="text-2xl font-bold h-full items-center pb-2 ml-4">Método de pago</h1>
            </div>
            <div className="flex justify-around bg-zinc-800 rounded-md w-full">
                <div className="flex items-center flex-row">
                    {/* Radio Button para recoger en tienda */}
                    <input
                        id="pickup"
                        type="radio"
                        value="pickup"
                        {...register('paymentMethod')}
                        checked={paymentMethod === 'pickup'}
                        onClick={() => handlePaymentMethodChange('pickup')}
                        className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <div className="p-1 m-1">
                        <label htmlFor="pickup" className="text-white">
                            Recoger en tienda
                        </label>
                    </div>
                    {/* Fin de recoger en tienda */}

                    {/* Radio Button para pago con tarjeta */}
                    <input
                        id="card"
                        type="radio"
                        value="card"
                        {...register('paymentMethod')}
                        checked={paymentMethod === 'card'}
                        onClick={() => handlePaymentMethodChange('card')}
                        className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <div className="p-1 m-1">
                        <label htmlFor="card" className="text-white">
                            Pago con tarjeta
                        </label>
                    </div>
                    {/* Fin de pago con tarjeta */}
                </div>
            </div>

            {/* Formulario para datos con tarjeta */}
            {paymentType === 'card' && (
                <div>
                    <h1 className="text-2xl font-bold items-center mt-4">Datos de la tarjeta</h1>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
                        {/* Número de tarjeta */}
                        <div className="text-sm font-medium text-gray-100">
                            <label htmlFor="cardNumber">Número de tarjeta</label>
                        </div>
                        <div className="relative flex">
                            <input
                                type="text"
                                id="cardNumber"
                                {...register('cardNumber')}
                                className="pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white"
                                placeholder="1234 5678 9012 3456"
                                onChange={handleCardNumberChange}
                                value={cardNumber || ''}
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 pointer-events-none flex items-center text-yellow-500">
                                <IoCardOutline size={20} />
                            </div>
                        </div>
                        {errors?.cardNumber && (
                            <div className="text-red-500 flex justify-items-end text-end mb-2 pb-2">
                                {errors.cardNumber.message}
                            </div>
                        )}

                        {/* Nombre en la tarjeta */}
                        <div className="text-sm font-medium text-gray-100">
                            <label htmlFor="cardName">Nombre en la tarjeta</label>
                        </div>
                        <div className="relative flex">
                            <input
                                type="text"
                                id="cardName"
                                {...register('cardName')}
                                className="pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white"
                                placeholder="Juanito Alcachofas"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 pointer-events-none flex items-center text-green-500">
                                <IoPersonOutline size={20} />
                            </div>
                        </div>
                        {errors?.cardName && (
                            <div className="text-red-500 flex justify-items-end text-end mb-2 pb-2">
                                {errors.cardName.message}
                            </div>
                        )}

                        {/* Fecha de expiración */}
                        <div className="text-sm font-medium text-gray-100">
                            <label htmlFor="expirationDate">Fecha de expiración (mm/aa)</label>
                        </div>
                        <div className="relative flex">
                            <input
                                type="text"
                                id="expirationDate"
                                {...register('expirationDate')}
                                value={expirationDate || ''}
                                className="pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white"
                                placeholder="mm/aa"
                                onChange={handleDateChange}
                                onBlur={() => trigger('expirationDate')}
                                maxLength={5}
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 pointer-events-none flex items-center text-blue-500">
                                <BsCalendar2Date size={20} />
                            </div>
                        </div>
                        {errors?.expirationDate && (
                            <div className="text-red-500 flex justify-items-end text-end mb-2 pb-2">
                                {errors.expirationDate.message}
                            </div>
                        )}

                        {/* CCV de la tarjeta */}
                        <div className="text-sm font-medium text-gray-100">
                            <label htmlFor="ccv">CCV</label>
                        </div>
                        <div className="relative flex">
                            <input
                                type="text"
                                inputMode="numeric"
                                id="ccv"
                                maxLength={3}
                                {...register('ccv')}
                                className="pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white"
                                placeholder="123"
                                autoComplete="off"
                                onChange={(e) => {
                                    const val = e.target.value.replace(/\D/g, '').slice(0, 3);
                                    setValue('ccv', val);
                                    trigger('ccv');
                                }}
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 pointer-events-none flex items-center text-orange-500">
                                <FaCcMastercard size={20} />
                            </div>
                        </div>
                        {errors?.ccv && (
                            <div className="text-red-500 flex justify-items-end text-end mb-2 pb-2">
                                {errors.ccv.message}
                            </div>
                        )}
                    </form>
                </div>
            )}
            {/* Fin de formulario para datos con tarjeta */}

            {/* Formulario para recoger en tienda */}
            {paymentType === 'pickup' && (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
                    {/* Nombre del cliente */}
                    <div className="text-sm font-medium text-gray-100">
                        <label htmlFor="userName">Nombre del cliente</label>
                    </div>
                    <div className="relative flex">
                        <input
                            type="text"
                            id="userName"
                            {...register('userName')}
                            className="pl-10 pr-4 py-2 border rounded-lg flex-1 text-gray-700 bg-white"
                            placeholder="Nombre del cliente"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 pointer-events-none flex items-center text-green-500">
                            <IoPersonOutline size={20} />
                        </div>
                    </div>
                    {errors?.userName && (
                        <div className="text-red-500 flex justify-items-end text-end mb-2 pb-2">
                            {errors.userName.message}
                        </div>
                    )}
                </form>
            )}
            {/* Fin de formulario para recoger en tienda */}

            <div className="bg-zinc-800 p-5 rounded-md w-full pb-2 flex justify-between">
                <Tooltip title="Revisar Orden" placement="left" className="text-gray-700">
                    <button
                        className="bg-transparent hover:bg-lime-700 text-lime-500 font-semibold hover:text-white py-2 px-4 border border-gray-700 hover:border-transparent rounded mb-2 mt-2 flex"
                        onClick={reviewConfirm}
                        type="button"
                    >
                        <GrFormPreviousLink className="mr-2 w-5 h-5" size={30} /> Revisar Orden
                    </button>
                </Tooltip>
                <Tooltip
                    title={paymentType === 'pickup' ? 'Finalizar pedido' : 'Agregar dirección'}
                    placement="right-end"
                >
                    <button
                        className="bg-transparent hover:bg-lime-700 text-lime-500 font-semibold hover:text-white py-2 px-4 border border-gray-700 hover:border-transparent rounded mb-2 mt-2 flex"
                        onClick={() => {
                            if (paymentType === 'pickup') setIsModalOpen(true);
                            else handleSubmit(onSubmit)();
                        }}
                        type="button"
                    >
                        {paymentType === 'pickup' ? 'Finalizar pedido' : 'Agregar dirección'}
                        <GrFormNextLink className="ml-2 w-5 h-5" size={30} />
                    </button>
                </Tooltip>
                <ConfirmModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onConfirm={handleSubmit(onSubmit, () => setIsModalOpen(false))}
                    title={'Confirmar Pedido'}
                    text={
                        '¿Estás seguro que deseas confirmar este pedido? Esta acción no se puede deshacer'
                    }
                    btnAccept={'Confirmar'}
                    btnCancel={'Cancelar'}
                />
            </div>
        </div>
    );
}

export default AddPayment;
