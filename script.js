let productos = [];
let inventario = [];

let ingresosTotales = 0;

/* =========================
    CARGA INICIAL
========================= */
window.onload = function () {
    cargarProductos();
    cargarInventario();
};

/* =========================
    CARGAR PRODUCTOS (INICIO)
========================= */
function cargarProductos() {

    fetch("http://localhost:3000/productos")
        .then(res => res.json())
        .then(data => {

            productos = data;
            calcularIngresos();
            mostrarProductos();

        })
        .catch(err => console.log(err));
}

/* =========================
    CARGAR INVENTARIO
========================= */
function cargarInventario() {

    fetch("http://localhost:3000/inventario")
        .then(res => res.json())
        .then(data => {

            inventario = data;
            mostrarInventario();

        })
        .catch(err => console.log(err));
}

/* =========================
    AGREGAR PRODUCTO (INICIO)
========================= */
function agregarProducto() {

    let nombre = document.getElementById("nombre").value;
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let precio = parseFloat(document.getElementById("precio").value);

    if (nombre === "" || isNaN(cantidad) || isNaN(precio)) {
        alert("Complete todos los campos");
        return;
    }

    let total = cantidad * precio;

    let estado = "";

    if (cantidad === 0) estado = "Agotado";
    else if (cantidad <= 5) estado = "Stock Bajo";
    else estado = "Disponible";

    fetch("http://localhost:3000/agregar-producto", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre,
            cantidad,
            precio,
            estado
        })
    })
    .then(res => res.json())
    .then(() => {

        limpiarCampos();
        cargarProductos();

    })
    .catch(err => console.log(err));
}

/* =========================
    AGREGAR INVENTARIO
========================= */
function agregarInventario() {

    let nombre = document.getElementById("nombre").value;
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let precio = parseFloat(document.getElementById("precio").value);

    if (nombre === "" || isNaN(cantidad) || isNaN(precio)) {
        alert("Complete todos los campos");
        return;
    }

    let estado = "";

    if (cantidad === 0) estado = "Agotado";
    else if (cantidad <= 5) estado = "Stock Bajo";
    else estado = "Disponible";

    fetch("http://localhost:3000/agregar-inventario", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre,
            cantidad,
            precio,
            estado
        })
    })
    .then(res => res.json())
    .then(() => {

        limpiarCampos();
        cargarInventario();

    })
    .catch(err => console.log(err));
}

/* =========================
    MOSTRAR PRODUCTOS
========================= */
function mostrarProductos() {

    let tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";

    productos.forEach((p) => {

        tabla.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.cantidad}</td>
                <td>S/ ${p.precio}</td>
                <td>S/ ${p.total}</td>
                <td>${p.estado}</td>
                <td>
                    <button onclick="eliminarProducto(${p.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("ingresos").textContent = ingresosTotales.toFixed(2);
    document.getElementById("cantidadProductos").textContent = productos.length;
}

/* =========================
    MOSTRAR INVENTARIO
========================= */
function mostrarInventario() {

    let tabla = document.getElementById("tablaInventario");

    if (!tabla) return;

    tabla.innerHTML = "";

    inventario.forEach((i) => {

        tabla.innerHTML += `
            <tr>
                <td>${i.nombre}</td>
                <td>${i.cantidad}</td>
                <td>S/ ${i.precio}</td>
                <td>${i.estado}</td>
                <td>
                    <button onclick="eliminarInventario(${i.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

/* =========================
    ELIMINAR
========================= */
function eliminarProducto(id) {

    fetch(`http://localhost:3000/eliminar-producto/${id}`, {
        method: "DELETE"
    })
    .then(() => cargarProductos())
    .catch(err => console.log(err));
}

function eliminarInventario(id) {

    fetch(`http://localhost:3000/eliminar-inventario/${id}`, {
        method: "DELETE"
    })
    .then(() => cargarInventario())
    .catch(err => console.log(err));
}

/* =========================
    INGRESOS
========================= */
function calcularIngresos() {

    ingresosTotales = 0;

    productos.forEach(p => {
        ingresosTotales += Number(p.total || 0);
    });
}

/* =========================
    LIMPIAR CAMPOS
========================= */
function limpiarCampos() {

    document.getElementById("nombre").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}