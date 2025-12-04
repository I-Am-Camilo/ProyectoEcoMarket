
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let ventas = JSON.parse(localStorage.getItem("ventas")) || [];


function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


function mostrarCarrito() {
    let tabla = document.getElementById("tablaCarrito");
    tabla.innerHTML = "";

    let total = 0;

    carrito.forEach((item, index) => {
        let subtotal = item.precio * item.cantidad;
        total += subtotal;

        let fila = `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.cantidad}</td>
                <td>$${item.precio}</td>
                <td>$${subtotal}</td>
                <td>
                    <button class="boton-eliminar" onclick="eliminarDelCarrito(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;

        tabla.innerHTML += fila;
    });

    document.querySelector(".total strong").innerHTML = `Total a pagar: $${total}`;
}


function agregarAlCarrito(idProducto) {
    let listaProductos = JSON.parse(localStorage.getItem("listaProductos")) || [];
    let producto = listaProductos.find(p => p.id == idProducto);

    if (!producto) {
        alert("Error: producto no encontrado.");
        return;
    }

    let existente = carrito.find(p => p.id == producto.id);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    guardarCarrito();
    alert("Producto agregado al carrito.");
    mostrarCarrito();
}


function eliminarDelCarrito(posicion) {
    carrito.splice(posicion, 1);
    guardarCarrito();
    mostrarCarrito();
}


let registroPrecio = 0;
let registroCantidad = 1;


function cargarProductosEnRegistro() {
    let combo = document.getElementById("registroProducto");
    if (!combo) return;
    combo.innerHTML = "<option value=''>Seleccione</option>";

    let listaProductos = JSON.parse(localStorage.getItem("listaProductos")) || [];

    listaProductos.forEach(prod => {
        let opcion = document.createElement("option");
        opcion.value = prod.id;
        opcion.textContent = prod.nombre;
        combo.appendChild(opcion);
    });
}


document.addEventListener("DOMContentLoaded", function() {
    let combo = document.getElementById("registroProducto");
    if (combo) {
        combo.addEventListener("change", function() {
            let id = this.value;
            if (!id) {
                document.getElementById("registroPrecio").value = 0;
                document.getElementById("registroSubtotal").value = 0;
                registroPrecio = 0;
                registroCantidad = 1;
                document.getElementById("registroCantidad").value = 1;
                return;
            }

            let listaProductos = JSON.parse(localStorage.getItem("listaProductos")) || [];
            let prod = listaProductos.find(p => p.id == id);

            registroPrecio = prod.precio;
            registroCantidad = 1;
            document.getElementById("registroCantidad").value = registroCantidad;
            document.getElementById("registroPrecio").value = registroPrecio;
            document.getElementById("registroSubtotal").value = registroPrecio * registroCantidad;
        });
    }

    cargarProductosEnRegistro();
    mostrarCarrito();
});


function modificarCantidad(cambio) {
    if (!registroPrecio) return;

    registroCantidad += cambio;
    if (registroCantidad < 1) registroCantidad = 1;

    document.getElementById("registroCantidad").value = registroCantidad;
    document.getElementById("registroSubtotal").value = registroPrecio * registroCantidad;
}

document.querySelector(".boton-vaciar").onclick = function() {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
};


document.querySelector(".boton-confirmar").onclick = function() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    let listaProductos = JSON.parse(localStorage.getItem("listaProductos")) || [];

    carrito.forEach(item => {
        let producto = listaProductos.find(p => p.id == item.id);
        if (!producto) return;

        ventas.push({
            idProducto: item.id,
            nombre: item.nombre,
            precioVenta: item.precio,
            costo: producto.costo || 0,
            cantidad: item.cantidad,
            fecha: new Date().toISOString()
        });
    });

    localStorage.setItem("ventas", JSON.stringify(ventas));

    alert("Compra realizada con éxito.");

    carrito = [];
    guardarCarrito();
    mostrarCarrito();

    if (document.getElementById("registroProducto")) {
        document.getElementById("registroProducto").value = "";
        document.getElementById("registroCantidad").value = 1;
        document.getElementById("registroPrecio").value = 0;
        document.getElementById("registroSubtotal").value = 0;
    }
};


document.querySelector(".boton-cancelar").onclick = function() {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();

    if (document.getElementById("registroProducto")) {
        document.getElementById("registroProducto").value = "";
        document.getElementById("registroCantidad").value = 1;
        document.getElementById("registroPrecio").value = 0;
        document.getElementById("registroSubtotal").value = 0;
    }
};
