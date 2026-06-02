import { Router } from "express";

import {
    obtenerVentas,
    crearVenta
} from "../controllers/ventas.controller.js";

const router = Router();

// Obtener todas las ventas registradas
router.get("/", obtenerVentas);

// Registrar una nueva venta
router.post("/", crearVenta);

export default router;