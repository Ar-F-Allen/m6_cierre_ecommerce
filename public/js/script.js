const contenedorProductos =
    document.getElementById("productos");

const carritoHTML =
    document.getElementById("carrito");

const totalHTML =
    document.getElementById("total");

const btnComprar =
    document.getElementById("btnComprar");

let carrito = [];

// Obtener productos desde la API
const cargarProductos = async () => {

    try {

        const response =
            await fetch("/productos");

        const productos =
            await response.json();

        mostrarProductos(productos);

    } catch (error) {

        console.error(error);
    }
};

// Mostrar productos en pantalla
const mostrarProductos = (productos) => {

    contenedorProductos.innerHTML = "";

    productos.forEach(producto => {

        contenedorProductos.innerHTML += `
            <div class="producto">
                <h3>${producto.nombre}</h3>

                <p>
                    Precio: $${producto.precio}
                </p>

                <p>
                    Stock: ${producto.stock}
                </p>

                <button onclick="agregarAlCarrito(${producto.id})">
                    Agregar al carrito
                </button>
            </div>
        `;
    });

    window.productos = productos;
};

// Agregar producto al carrito
const agregarAlCarrito = (id) => {

    const producto =
        window.productos.find(
            p => p.id === id
        );

    // Verificar stock disponible
    if (producto.stock <= 0) {

        alert("Producto sin stock");

        return;
    }
    // Impedir productos duplicados en el carrito
    const existe = carrito.find(
    item => item.id === producto.id
    );

    if (existe) {

    alert("Producto ya agregado al carrito");

    return;
    }

    carrito.push(producto);

    actualizarCarrito();
};

// Actualizar vista del carrito
const actualizarCarrito = () => {

    carritoHTML.innerHTML = "";

    let total = 0;

    carrito.forEach(producto => {

        total += producto.precio;

        carritoHTML.innerHTML += `
            <li>
                ${producto.nombre}
            </li>
        `;
    });

    totalHTML.textContent = total;
};

// Registrar compra
btnComprar.addEventListener(
    "click",
    async () => {

        try {

            if (carrito.length === 0) {

                alert(
                    "Debe agregar productos al carrito"
                );

                return;
            }

            const response =
                await fetch("/ventas", {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        carrito
                    })
                });

            const data = await response.json();

            // Si el servidor devuelve un error
            if (!response.ok) {

                alert(data.error);

                return;
            }

            alert("Compra realizada correctamente");

            carrito = [];

            actualizarCarrito();

            cargarProductos();

        } catch (error) {

            console.error(error);
        }
    }
);

cargarProductos();