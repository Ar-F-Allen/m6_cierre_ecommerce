import { v4 as uuidv4 } from "uuid";

import {
    leerArchivoJSON,
    escribirArchivoJSON
} from "../utils/fileManager.js";

const RUTA_PRODUCTOS = "./data/productos.json";
const RUTA_VENTAS = "./data/ventas.json";

// Obtener todas las ventas
export const obtenerVentasService = async () => {

    return await leerArchivoJSON(
        RUTA_VENTAS
    );
};

// Registrar una venta y actualizar stock
export const crearVentaService = async (
    carrito
) => {

    const productos = await leerArchivoJSON(
        RUTA_PRODUCTOS
    );

    // Validar stock disponible
    for (const item of carrito) {

        const producto = productos.find(
            p => p.id === item.id
        );

        if (!producto) {
            throw new Error(
                `Producto ${item.id} no existe`
            );
        }

        if (producto.stock < 1) {
            throw new Error(
                `Sin stock para ${producto.nombre}`
            );
        }
    }

    // Descontar stock
    carrito.forEach(item => {

        const producto = productos.find(
            p => p.id === item.id
        );

        producto.stock--;
    });

    await escribirArchivoJSON(
        RUTA_PRODUCTOS,
        productos
    );

    const ventas = await leerArchivoJSON(
        RUTA_VENTAS
    );

    const venta = {
        id: uuidv4(),
        fecha: new Date().toISOString(),
        productos: carrito
    };

    ventas.push(venta);

    await escribirArchivoJSON(
        RUTA_VENTAS,
        ventas
    );

    return venta;
};