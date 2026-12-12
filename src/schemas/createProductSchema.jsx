import { z } from 'zod';

export const productSchema = z.object({
    name: z
        .string('Nombre de producto requerido')
        .trim()
        .min(3, 'El nombre del producto debe tener al menos 3 caracteres'),
    price: z.number('Precio del producto requerido').positive('El número debe ser mayor a 0'),
    quantity: z
        .number('La cantidad debe ser un número válido')
        .int('La cantidad debe ser un número entero')
        .min(0, 'La cantidad debe ser mayor o igual a 0'),
}); //Fin de productSchema
