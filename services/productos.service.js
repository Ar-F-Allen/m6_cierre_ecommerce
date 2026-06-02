import {
    leerArchivoJSON,
    escribirArchivoJSON
} from "../utils/fileManager.js";

const RUTA_PRODUCTOS = "./data/productos.json";

// Obtener todos los productos
export const obtenerProductosService = async () => {
    return await leerArchivoJSON(RUTA_PRODUCTOS);
};

// Crear un nuevo producto
export const crearProductoService = async (nuevoProducto) => {

    const productos = await leerArchivoJSON(RUTA_PRODUCTOS);

    // Agregar producto al arreglo
    productos.push(nuevoProducto);

    // Guardar cambios en el archivo
    await escribirArchivoJSON(
        RUTA_PRODUCTOS,
        productos
    );

    return nuevoProducto;
};

// Actualizar un producto existente
export const actualizarProductoService = async (
    id,
    datosActualizados
) => {

    const productos = await leerArchivoJSON(RUTA_PRODUCTOS);

    // Buscar la posición del producto
    const index = productos.findIndex(
        producto => producto.id === id
    );

    if (index === -1) {
        return null;
    }

    // Actualizar solo los campos recibidos
    productos[index] = {
        ...productos[index],
        ...datosActualizados
    };

    await escribirArchivoJSON(
        RUTA_PRODUCTOS,
        productos
    );

    return productos[index];
};

// Eliminar un producto por id
export const eliminarProductoService = async (id) => {

    const productos = await leerArchivoJSON(RUTA_PRODUCTOS);

    const index = productos.findIndex(
        producto => producto.id === id
    );

    if (index === -1) {
        return false;
    }

    productos.splice(index, 1);

    await escribirArchivoJSON(
        RUTA_PRODUCTOS,
        productos
    );

    return true;
};