function iniciarSesion() {
    let correo = document.getElementById("campoCorreo").value.trim();
    let contrasena = document.getElementById("campoContrasena").value;

    if (!correo || !contrasena) {
        alert("Ingrese correo y contraseña.");
        return;
    }


    let listaUsuarios = JSON.parse(localStorage.getItem("listaUsuarios")) || [];

    
    let usuario = listaUsuarios.find(u => u.correo === correo && u.password === contrasena);

    if (!usuario) {
        alert("Correo o contraseña incorrectos.");
        return;
    }

    
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

    
    localStorage.setItem("rol", usuario.rol);

    
    window.location.href = "../index.html";
}
