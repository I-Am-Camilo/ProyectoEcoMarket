if (!localStorage.getItem("listaCategorias")) {
    localStorage.setItem("listaCategorias", JSON.stringify([]));
}


function obtenerCategorias() {
    return JSON.parse(localStorage.getItem("listaCategorias")) || [];
}


function guardarCategorias(lista) {
    localStorage.setItem("listaCategorias", JSON.stringify(lista));
}


function generarIdCategoria() {
    let lista = obtenerCategorias();
    return lista.length === 0 ? 1 : lista[lista.length - 1].id + 1;
}


function crearCategoria() {
    let nombre = document.getElementById("campoNombreCategoria").value.trim();
    let descripcion = document.getElementById("campoDescripcionCategoria").value.trim();

    if (nombre === "") {
        alert("El nombre de la categoría es obligatorio.");
        return;
    }

    let lista = obtenerCategorias();

    
    if (lista.some(cat => cat.nombre.toLowerCase() === nombre.toLowerCase())) {
        alert("El nombre de la categoría ya existe.");
        return;
    }

    let nuevaCategoria = {
        id: generarIdCategoria(),
        nombre: nombre,
        descripcion: descripcion
    };

    lista.push(nuevaCategoria);
    guardarCategorias(lista);
    alert("Categoría creada exitosamente.");
    limpiarFormulario();
    leerCategorias();
}


function leerCategorias() {
    let lista = obtenerCategorias();
    let tabla = document.getElementById("tablaCategorias");
    tabla.innerHTML = "";

    lista.forEach(cat => {
        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${cat.id}</td>
            <td>${cat.nombre}</td>
            <td>${cat.descripcion}</td>
        `;

        
        fila.onclick = function () {
            document.getElementById("campoIdCategoria").value = cat.id;
            document.getElementById("campoNombreCategoria").value = cat.nombre;
            document.getElementById("campoDescripcionCategoria").value = cat.descripcion;
        };

        tabla.appendChild(fila);
    });
}


function actualizarCategoria() {
    let id = document.getElementById("campoIdCategoria").value;
    if (id === "") {
        alert("Seleccione una categoría para actualizar.");
        return;
    }

    let nombre = document.getElementById("campoNombreCategoria").value.trim();
    let descripcion = document.getElementById("campoDescripcionCategoria").value.trim();

    if (nombre === "") {
        alert("El nombre de la categoría es obligatorio.");
        return;
    }

    let lista = obtenerCategorias();
    let index = lista.findIndex(cat => cat.id == id);

    
    if (lista.some((cat, i) => i !== index && cat.nombre.toLowerCase() === nombre.toLowerCase())) {
        alert("El nombre de la categoría ya existe.");
        return;
    }

    lista[index].nombre = nombre;
    lista[index].descripcion = descripcion;

    guardarCategorias(lista);
    alert("Categoría actualizada exitosamente.");
    limpiarFormulario();
    leerCategorias();
}


function eliminarCategoria() {
    let id = document.getElementById("campoIdCategoria").value;
    if (id === "") {
        alert("Seleccione una categoría para eliminar.");
        return;
    }

    let lista = obtenerCategorias();
    lista = lista.filter(cat => cat.id != id);

    guardarCategorias(lista);
    alert("Categoría eliminada.");
    limpiarFormulario();
    leerCategorias();
}


function limpiarFormulario() {
    document.getElementById("campoIdCategoria").value = "";
    document.getElementById("campoNombreCategoria").value = "";
    document.getElementById("campoDescripcionCategoria").value = "";
}


document.addEventListener("DOMContentLoaded", () => {
    leerCategorias();
});

