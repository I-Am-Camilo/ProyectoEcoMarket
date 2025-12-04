
function obtenerProductos() {
    return JSON.parse(localStorage.getItem("listaProductos")) || [];
}


document.addEventListener("DOMContentLoaded", () => {
    let listaCategorias = JSON.parse(localStorage.getItem("listaCategorias")) || [];
    let combo = document.getElementById("filtroCategoria");
    combo.innerHTML = "<option value=''>Seleccione</option>";
    listaCategorias.forEach(cat => {
        let op = document.createElement("option");
        op.value = cat.nombre;
        op.textContent = cat.nombre;
        combo.appendChild(op);
    });
});


function buscarProductos() {
    let nombreFiltro = document.getElementById("filtroNombre").value.trim().toLowerCase();
    let categoriaFiltro = document.getElementById("filtroCategoria").value;
    let etiquetaFiltro = document.getElementById("filtroEtiqueta").value;

    let lista = obtenerProductos();

    let resultados = lista.filter(prod => {
        let cumpleNombre = prod.nombre.toLowerCase().includes(nombreFiltro);
        let cumpleCategoria = categoriaFiltro === "" || prod.categoria === categoriaFiltro;
        let cumpleEtiqueta = etiquetaFiltro === "" || prod.etiqueta === etiquetaFiltro;

        return cumpleNombre && cumpleCategoria && cumpleEtiqueta;
    });

    mostrarResultados(resultados);
}


function mostrarResultados(lista) {
    let tabla = document.getElementById("tablaResultados");
    tabla.innerHTML = "";

    if (lista.length === 0) {
        tabla.innerHTML = "<tr><td colspan='6'>No se encontraron productos</td></tr>";
        return;
    }

    lista.forEach(prod => {
        let fila = `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.nombre}</td>
                <td>${prod.categoria}</td>
                <td>$${prod.precio}</td>
                <td>${prod.etiqueta}</td>
                <td>
                    <button class="boton-agregar" onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
                </td>
            </tr>
        `;
        tabla.innerHTML += fila;
    });
}

function agregarAlCarrito(idProducto) {
    let listaProductos = obtenerProductos();
    let producto = listaProductos.find(p => p.id == idProducto);

    if (!producto) {
        alert("Producto no encontrado.");
        return;
    }

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let existente = carrito.find(p => p.id === producto.id);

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

    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert(`"${producto.nombre}" agregado al carrito.`);
}

