import {
    obtenerVentasService,
    crearVentaService
} from "../services/ventas.service.js";

// Obtener todas las ventas
export const obtenerVentas = async (req, res) => {

    try {

        const ventas = await obtenerVentasService();

        res.status(200).json(ventas);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al obtener ventas"
        });
    }
};

// Registrar una nueva venta
export const crearVenta = async (req, res) => {

    try {

        const { carrito } = req.body;

        if (!carrito || carrito.length === 0) {

            return res.status(400).json({
                error: "El carrito está vacío"
            });
        }

        const venta = await crearVentaService(carrito);

        res.status(201).json(venta);

    } catch (error) {

        console.error(error);

        res.status(400).json({
        error: error.message
        });
    }
};