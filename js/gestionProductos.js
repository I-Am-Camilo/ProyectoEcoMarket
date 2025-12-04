
if (!localStorage.getItem("listaProductos")) {
    localStorage.setItem("listaProductos", JSON.stringify([]));
}


function obtenerProductos() {
    return JSON.parse(localStorage.getItem("listaProductos")) || [];
}


function guardarProductos(lista) {
    localStorage.setItem("listaProductos", JSON.stringify(lista));
}


function cargarCategoriasEnCombo() {
    let combo = document.getElementById("campoCategoriaProducto");
    combo.innerHTML = "<option value=''>Seleccione</option>";
    let categorias = JSON.parse(localStorage.getItem("listaCategorias")) || [];

    categorias.forEach(cat => {
        let opcion = document.createElement("option");
        opcion.value = cat.nombre;
        opcion.textContent = cat.nombre;
        combo.appendChild(opcion);
    });
}


function limpiarFormularioProducto() {
    document.getElementById("campoIdProducto").value = "";
    document.getElementById("campoNombreProducto").value = "";
    document.getElementById("campoDescripcionProducto").value = "";
    document.getElementById("campoCostoProducto").value = "";
    document.getElementById("campoPrecioProducto").value = "";
    document.getElementById("campoCategoriaProducto").value = "";
    document.getElementById("campoEtiquetaProducto").value = "";
    document.getElementById("campoEstadoProducto").value = "";
    document.getElementById("campoImagenProducto").value = "";
    document.getElementById("campoImpactoProducto").value = "";
}


function generarIdProducto() {
    let lista = obtenerProductos();
    return lista.length === 0 ? 1 : lista[lista.length - 1].id + 1;
}


function crearProducto() {
    let nombre = document.getElementById("campoNombreProducto").value.trim();
    let descripcion = document.getElementById("campoDescripcionProducto").value.trim();
    let costo = document.getElementById("campoCostoProducto").value.trim();
    let precio = document.getElementById("campoPrecioProducto").value.trim();
    let categoria = document.getElementById("campoCategoriaProducto").value;
    let etiqueta = document.getElementById("campoEtiquetaProducto").value;
    let estado = document.getElementById("campoEstadoProducto").value;
    let imagen = document.getElementById("campoImagenProducto").value.trim();
    let impacto = document.getElementById("campoImpactoProducto").value.trim();

   
    if (!nombre || !descripcion || !costo || !precio || !categoria || !etiqueta || !estado) {
        alert("Debe llenar todos los campos obligatorios.");
        return;
    }

    if (Number(precio) <= Number(costo)) {
        alert("El precio debe ser mayor que el costo.");
        return;
    }

    let lista = obtenerProductos();

    let nuevoProducto = {
        id: generarIdProducto(),
        nombre: nombre,
        descripcion: descripcion,
        costo: Number(costo),
        precio: Number(precio),
        categoria: categoria,
        etiqueta: etiqueta,
        estado: estado,
        imagen: imagen,
        impacto: Number(impacto) || 0,
        fechaRegistro: new Date().toISOString().slice(0, 10) // yyyy-mm-dd
    };

    lista.push(nuevoProducto);
    guardarProductos(lista);

    alert("Producto creado correctamente.");
    limpiarFormularioProducto();
    leerProductos();
}


function leerProductos() {
    let tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";
    let lista = obtenerProductos();

    lista.forEach(prod => {
        let fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${prod.id}</td>
            <td>${prod.nombre}</td>
            <td>${prod.categoria}</td>
            <td>$${prod.precio}</td>
            <td>${prod.etiqueta}</td>
            <td>${prod.estado}</td>
        `;
        fila.onclick = function() {
            document.getElementById("campoIdProducto").value = prod.id;
            document.getElementById("campoNombreProducto").value = prod.nombre;
            document.getElementById("campoDescripcionProducto").value = prod.descripcion;
            document.getElementById("campoCostoProducto").value = prod.costo;
            document.getElementById("campoPrecioProducto").value = prod.precio;
            document.getElementById("campoCategoriaProducto").value = prod.categoria;
            document.getElementById("campoEtiquetaProducto").value = prod.etiqueta;
            document.getElementById("campoEstadoProducto").value = prod.estado;
            document.getElementById("campoImagenProducto").value = prod.imagen;
            document.getElementById("campoImpactoProducto").value = prod.impacto;
        };
        tabla.appendChild(fila);
    });
}


function actualizarProducto() {
    let id = document.getElementById("campoIdProducto").value;
    if (!id) {
        alert("Debe seleccionar un producto.");
        return;
    }

    let lista = obtenerProductos();
    let prod = lista.find(p => p.id == id);

    let nombre = document.getElementById("campoNombreProducto").value.trim();
    let descripcion = document.getElementById("campoDescripcionProducto").value.trim();
    let costo = Number(document.getElementById("campoCostoProducto").value.trim());
    let precio = Number(document.getElementById("campoPrecioProducto").value.trim());
    let categoria = document.getElementById("campoCategoriaProducto").value;
    let etiqueta = document.getElementById("campoEtiquetaProducto").value;
    let estado = document.getElementById("campoEstadoProducto").value;
    let imagen = document.getElementById("campoImagenProducto").value.trim();
    let impacto = Number(document.getElementById("campoImpactoProducto").value.trim());

    if (!nombre || !descripcion || !costo || !precio || !categoria || !etiqueta || !estado) {
        alert("Debe llenar todos los campos obligatorios.");
        return;
    }

    if (precio <= costo) {
        alert("El precio debe ser mayor que el costo.");
        return;
    }

    prod.nombre = nombre;
    prod.descripcion = descripcion;
    prod.costo = costo;
    prod.precio = precio;
    prod.categoria = categoria;
    prod.etiqueta = etiqueta;
    prod.estado = estado;
    prod.imagen = imagen;
    prod.impacto = impacto;

    guardarProductos(lista);
    alert("Producto actualizado.");
    limpiarFormularioProducto();
    leerProductos();
}


function eliminarProducto() {
    let id = document.getElementById("campoIdProducto").value;
    if (!id) {
        alert("Debe seleccionar un producto.");
        return;
    }

    let lista = obtenerProductos();
    lista = lista.filter(p => p.id != id);
    guardarProductos(lista);

    alert("Producto eliminado.");
    limpiarFormularioProducto();
    leerProductos();
}


document.addEventListener("DOMContentLoaded", () => {
    cargarCategoriasEnCombo();
    leerProductos();
});

