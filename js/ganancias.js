
document.addEventListener("DOMContentLoaded", () => {
    cargarProductosCombo();
});


function cargarProductosCombo() {
    let listaProductos = JSON.parse(localStorage.getItem("listaProductos")) || [];
    let combo = document.getElementById("productoSeleccionado");
    combo.innerHTML = "<option value=''>Seleccione</option>";

    listaProductos.forEach(p => {
        let op = document.createElement("option");
        op.value = p.id;
        op.textContent = p.nombre;
        combo.appendChild(op);
    });
}


function consultarGananciasPorMes() {
    let anio = document.getElementById("anioMes").value;
    let tabla = document.getElementById("tablaMes").querySelector("tbody");
    tabla.innerHTML = "";

    let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

    let gananciasMes = Array(12).fill(0);

    ventas.forEach(v => {
        let fecha = new Date(v.fecha);
        if (fecha.getFullYear() == anio) {
            let mes = fecha.getMonth();
            let ganancia = (v.precioVenta - v.costo) * v.cantidad;
            gananciasMes[mes] += ganancia;
        }
    });

    let meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                 "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

    meses.forEach((m, i) => {
        let fila = `<tr>
            <td>${m}</td>
            <td>$${gananciasMes[i]}</td>
        </tr>`;
        tabla.innerHTML += fila;
    });

    dibujarGrafico("graficoMes", meses, gananciasMes, "Ganancias por Mes ($)");
}


function consultarGananciasPorProducto() {
    let anio = document.getElementById("anioProducto").value;
    let idProducto = document.getElementById("productoSeleccionado").value;

    if (!idProducto) {
        alert("Seleccione un producto");
        return;
    }

    let ventas = JSON.parse(localStorage.getItem("ventas")) || [];
    let tabla = document.getElementById("tablaProducto").querySelector("tbody");
    tabla.innerHTML = "";

    let gananciasMes = Array(12).fill(0);

    ventas.forEach(v => {
        let fecha = new Date(v.fecha);
        if (fecha.getFullYear() == anio && v.idProducto == idProducto) {
            let mes = fecha.getMonth();
            let ganancia = (v.precioVenta - v.costo) * v.cantidad;
            gananciasMes[mes] += ganancia;

            let fila = `<tr>
                <td>${mes+1}</td>
                <td>$${v.precioVenta}</td>
                <td>$${v.costo}</td>
                <td>${v.cantidad}</td>
                <td>$${ganancia}</td>
            </tr>`;
            tabla.innerHTML += fila;
        }
    });

    let meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                 "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

    dibujarGrafico("graficoProducto", meses, gananciasMes, "Ganancias del Producto ($)");
}


function dibujarGrafico(idCanvas, etiquetas, datos, titulo) {
    let canvas = document.getElementById(idCanvas);
    let ctx = canvas.getContext("2d");

   
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let max = Math.max(...datos);
    let anchoBarra = canvas.width / (datos.length * 2);
    let margen = anchoBarra / 2;

    datos.forEach((d, i) => {
        let alto = d / (max || 1) * (canvas.height - 40);
        ctx.fillStyle = "#66bb6a";
        ctx.fillRect(i * anchoBarra*2 + margen, canvas.height - alto - 20, anchoBarra, alto);

        ctx.fillStyle = "#000";
        ctx.textAlign = "center";
        ctx.fillText(etiquetas[i], i * anchoBarra*2 + margen + anchoBarra/2, canvas.height - 5);
    });

    ctx.fillStyle = "#1b5e20";
    ctx.font = "16px Arial";
    ctx.textAlign = "center";
    ctx.fillText(titulo, canvas.width/2, 15);
}

