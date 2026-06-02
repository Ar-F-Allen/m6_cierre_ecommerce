import {
    obtenerProductosService,
    crearProductoService,
    actualizarProductoService,
    eliminarProductoService
} from "../services/productos.service.js";

// GET /productos
// Devuelve todos los productos almacenados
export const obtenerProductos = async (req, res) => {

    try {

        const productos = await obtenerProductosService();

        res.status(200).json(productos);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al obtener productos"
        });
    }
};

// POST /productos
// Registra un nuevo producto
export const crearProducto = async (req, res) => {

    try {

        const { nombre, precio, stock } = req.body;

        // Validación básica
        if (!nombre || precio === undefined || stock === undefined) {

            return res.status(400).json({
                error: "Todos los campos son obligatorios"
            });
        }

        const productos = await obtenerProductosService();

        const nuevoId =
            productos.length > 0
                ? Math.max(...productos.map(p => p.id)) + 1
                : 1;

        const nuevoProducto = {
            id: nuevoId,
            nombre,
            precio,
            stock
        };

        const productoCreado =
            await crearProductoService(nuevoProducto);

        res.status(201).json(productoCreado);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al crear producto"
        });
    }
};

// PUT /producto
// Actualiza un producto existente
export const actualizarProducto = async (req, res) => {

    try {

        const { id, nombre, precio, stock } = req.body;

        if (!id) {

            return res.status(400).json({
                error: "Debe enviar el id"
            });
        }

        const productoActualizado =
            await actualizarProductoService(
                Number(id),
                {
                    nombre,
                    precio,
                    stock
                }
            );

        if (!productoActualizado) {

            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.status(200).json(productoActualizado);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al actualizar producto"
        });
    }
};

// DELETE /producto
// Elimina un producto por id
export const eliminarProducto = async (req, res) => {

    try {

        const { id } = req.body;

        if (!id) {

            return res.status(400).json({
                error: "Debe enviar el id"
            });
        }

        const eliminado =
            await eliminarProductoService(Number(id));

        if (!eliminado) {

            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Producto eliminado correctamente"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al eliminar producto"
        });
    }
};