
let listaUsuarios = JSON.parse(localStorage.getItem("listaUsuarios")) || [];


function mostrarUsuarios() {
    let tabla = document.getElementById("tablaUsuarios");
    tabla.innerHTML = "";

    listaUsuarios.forEach(usuario => {
        let fila = `<tr onclick="seleccionarUsuario(${usuario.id})">
            <td>${usuario.id}</td>
            <td>${usuario.nombre}</td>
            <td>${usuario.correo}</td>
            <td>${usuario.rol}</td>
            <td>${usuario.telefono}</td>
            <td>${usuario.fechaRegistro}</td>
        </tr>`;
        tabla.innerHTML += fila;
    });
}


function mostrarFormulario(tipo) {
    document.getElementById("formularioUsuario").style.display = "block";

    if (tipo === "crear") {
        document.getElementById("tituloFormulario").textContent = "Agregar Usuario";
        limpiarFormulario();
    } else {
        document.getElementById("tituloFormulario").textContent = "Editar Usuario";
    }
}

function ocultarFormulario() {
    document.getElementById("formularioUsuario").style.display = "none";
    limpiarFormulario();
}


function limpiarFormulario() {
    document.getElementById("campoIdUsuario").value = "";
    document.getElementById("campoNombreUsuario").value = "";
    document.getElementById("campoCorreoUsuario").value = "";
    document.getElementById("campoPasswordUsuario").value = "";
    document.getElementById("campoTelefonoUsuario").value = "";
    document.getElementById("campoRolUsuario").value = "Usuario";
}


function seleccionarUsuario(id) {
    let usuario = listaUsuarios.find(u => u.id == id);
    if (!usuario) return;

    document.getElementById("campoIdUsuario").value = usuario.id;
    document.getElementById("campoNombreUsuario").value = usuario.nombre;
    document.getElementById("campoCorreoUsuario").value = usuario.correo;
    document.getElementById("campoPasswordUsuario").value = usuario.password;
    document.getElementById("campoTelefonoUsuario").value = usuario.telefono;
    document.getElementById("campoRolUsuario").value = usuario.rol;

    mostrarFormulario("editar");
}


function guardarUsuario() {
    let id = document.getElementById("campoIdUsuario").value;
    let nombre = document.getElementById("campoNombreUsuario").value;
    let correo = document.getElementById("campoCorreoUsuario").value;
    let password = document.getElementById("campoPasswordUsuario").value;
    let telefono = document.getElementById("campoTelefonoUsuario").value;
    let rol = document.getElementById("campoRolUsuario").value;
    let fechaRegistro = new Date().toISOString().split("T")[0];

    if (!nombre || !correo || !password) {
        alert("Complete los campos obligatorios.");
        return;
    }

    if (id) {
        
        let usuario = listaUsuarios.find(u => u.id == id);
        usuario.nombre = nombre;
        usuario.correo = correo;
        usuario.password = password;
        usuario.telefono = telefono;
        usuario.rol = rol;
    } else {
        
        let nuevoUsuario = {
            id: listaUsuarios.length + 1,
            nombre,
            correo,
            password,
            telefono,
            rol,
            fechaRegistro
        };
        listaUsuarios.push(nuevoUsuario);
    }

    localStorage.setItem("listaUsuarios", JSON.stringify(listaUsuarios));
    mostrarUsuarios();
    ocultarFormulario();
}


function eliminarUsuario() {
    let id = document.getElementById("campoIdUsuario").value;
    if (!id) {
        alert("Seleccione un usuario para eliminar.");
        return;
    }

    listaUsuarios = listaUsuarios.filter(u => u.id != id);
    localStorage.setItem("listaUsuarios", JSON.stringify(listaUsuarios));

    mostrarUsuarios();
    limpiarFormulario();
}


document.addEventListener("DOMContentLoaded", mostrarUsuarios);
