document.addEventListener("DOMContentLoaded", () => {
    let ventas = JSON.parse(localStorage.getItem("ventas")) || [];
    let productos = JSON.parse(localStorage.getItem("listaProductos")) || [];

    let totalImpacto = 0;

    ventas.forEach(venta => {
        
        let producto = productos.find(p => p.id == venta.idProducto);
        if (!producto) return;

        
        let impactoVenta = (producto.impacto || 0) * venta.cantidad;

        totalImpacto += impactoVenta;
    });

    document.getElementById("impactoTotal").textContent =
        totalImpacto.toFixed(2) + " kg de CO₂ evitados";
});

