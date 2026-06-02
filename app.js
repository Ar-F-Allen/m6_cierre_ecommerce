import express from "express";
import cors from "cors";
import { engine } from "express-handlebars";

import productosRoutes from "./routes/productos.routes.js";
import ventasRoutes from "./routes/ventas.routes.js";
import {obtenerProductosService} from "./services/productos.service.js";
import {obtenerVentasService} from "./services/ventas.service.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.engine("handlebars", engine());

app.set("view engine", "handlebars");
app.set("views", "./views");

app.get("/", (req, res) => {
    res.render("home");
});

//vista /productos
app.get("/vista-productos", async (req, res) => {

    const productos =
        await obtenerProductosService();

    res.render("productos", {
        productos
    });
});

//vista /ventas
app.get("/vista-ventas", async (req, res) => {

    const ventas =
        await obtenerVentasService();

    res.render("ventas", {
        ventas
    });
});

app.use("/productos", productosRoutes);
app.use("/ventas", ventasRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Ruta no encontrada"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});