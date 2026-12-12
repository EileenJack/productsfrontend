import { createContext, useContext } from 'react';

export const ProductsContext = createContext();

export const useProducts = () => {
    const context = useContext(ProductsContext);
    if (!context) throw new Error('useProduct debe estar definido en un contexto');

    return context;
}; //Fin de useProducts
