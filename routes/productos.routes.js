import { Router } from "express";

import {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../controllers/productos.controller.js";

const router = Router();

// Obtener todos los productos
router.get("/", obtenerProductos);

// Registrar un nuevo producto
router.post("/", crearProducto);

// Actualizar un producto existente
router.put("/", actualizarProducto);

// Eliminar un producto
router.delete("/", eliminarProducto);

export default router;