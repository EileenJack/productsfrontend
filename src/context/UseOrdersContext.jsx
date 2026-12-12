import { createContext, useContext } from 'react';

export const OrderContext = createContext();

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) throw new Error('useOrder debe estar definido en un contexto');

    return context;
}; //Fin de useOrders
