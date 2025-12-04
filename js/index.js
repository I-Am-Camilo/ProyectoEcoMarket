
document.addEventListener("DOMContentLoaded", function () {

    
    let btnBuscar = document.querySelector(".navRow .btnNav");
    if (btnBuscar) {
        btnBuscar.onclick = function () {
            window.location.href = "html/busqueda.html";
        };
    }

    
    let btnCarrito = document.querySelectorAll(".btnNav")[2];
    if (btnCarrito) {
        btnCarrito.onclick = function () {
            window.location.href = "html/carrito.html";
        };
    }

    
    let btnLogin = document.querySelectorAll(".btnNav")[3];
    if (btnLogin) {
        btnLogin.onclick = function () {
            window.location.href = "html/inicioSesion.html";
        };
    }

    
    let btnImpacto = document.getElementById("btnImpacto");
    if (btnImpacto) {
        btnImpacto.onclick = function () {
            window.location.href = "html/impactoEcologico.html";
        };
    }

   
    let btnMenu = document.querySelectorAll(".btnNav")[4];
    if (btnMenu) {
        btnMenu.onclick = function () {
            mostrarMenuDinamico();
        };
    }

});



function mostrarMenuDinamico() {

    
    let rol = localStorage.getItem("rol");

    
    if (!rol) {
        alert("Debe iniciar sesión para ver el menú.");
        window.location.href = "html/inicioSesion.html";
        return;
    }

    
    let overlay = document.createElement("div");
    overlay.id = "menuOverlay";
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0,0,0,0.3)";
    overlay.style.zIndex = "999";
    overlay.onclick = function () {
        cerrarMenu();
    };
    document.body.appendChild(overlay);

    
    let menu = document.createElement("div");
    menu.id = "menuLateral";
    menu.style.position = "fixed";
    menu.style.top = "0";
    menu.style.right = "0";
    menu.style.width = "260px";
    menu.style.height = "100%";
    menu.style.backgroundColor = "white";
    menu.style.boxShadow = "-3px 0 10px rgba(0,0,0,0.25)";
    menu.style.padding = "20px";
    menu.style.zIndex = "1000";
    menu.style.display = "flex";
    menu.style.flexDirection = "column";
    menu.style.gap = "15px";

   
    let titulo = document.createElement("h3");
    titulo.innerText = "Menú";
    titulo.style.color = "#2f5e2f";
    titulo.style.textAlign = "center";
    menu.appendChild(titulo);

 
    let opciones = [];

    if (rol === "Administrador") {
        opciones = [
            { nombre: "Gestión de categorías", link: "html/gestionCategorias.html" },
            { nombre: "Gestión de Usuarios", link: "html/gestionUsuario.html" },
            { nombre: "Gestión de Productos", link: "html/gestionProductos.html" },
            { nombre: "Ganancias", link: "html/ganancias.html" },
            { nombre: "Cerrar Sesión", link: "cerrar" }
        ];
    }

    if (rol === "Vendedor") {
        opciones = [
            { nombre: "Gestión de categorías", link: "html/gestionCategorias.html" },
            { nombre: "Gestión de Productos", link: "html/gestionProductos.html" },
            { nombre: "Ganancias", link: "html/ganancias.html" },
            { nombre: "Cerrar Sesión", link: "cerrar" }
        ];
    }

    if (rol === "Cliente" || rol === "Usuario") {
        opciones = [
            { nombre: "Carrito", link: "html/carrito.html" },
            { nombre: "Mi impacto ecológico", link: "html/impactoEcologico.html" },
            { nombre: "Cerrar Sesión", link: "cerrar" }
        ];
    }


   
    opciones.forEach(op => {

        let btn = document.createElement("button");
        btn.innerText = op.nombre;
        btn.style.padding = "10px";
        btn.style.border = "1px solid #b5b5b5";
        btn.style.borderRadius = "6px";
        btn.style.cursor = "pointer";
        btn.style.backgroundColor = "#f4fff4";

        btn.onclick = function () {
            if (op.link === "cerrar") {
                localStorage.removeItem("usuarioActivo");
                localStorage.removeItem("rol");
                window.location.href = "html/inicioSesion.html";
            } else {
                window.location.href = op.link;
            }
        };

        menu.appendChild(btn);
    });

    document.body.appendChild(menu);
}


function cerrarMenu() {
    let overlay = document.getElementById("menuOverlay");
    let menu = document.getElementById("menuLateral");
    if (overlay) overlay.remove();
    if (menu) menu.remove();
}

function cargarCategoriasEnIndex() {
    let combo = document.getElementById("categoriasManejadas");
    if (!combo) return;

    let categorias = JSON.parse(localStorage.getItem("listaCategorias")) || [];

    combo.innerHTML = "<option value=''>Categorías Manejadas  (visualización)</option>";

    categorias.forEach(cat => {
        let opcion = document.createElement("option");
        opcion.value = cat.id;
        opcion.textContent = cat.nombre;
        combo.appendChild(opcion);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    cargarCategoriasEnIndex();
});
