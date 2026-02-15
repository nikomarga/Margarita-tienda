document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "https://margarita-backend.onrender.com/productos";
    const contenedor = document.getElementById("productos-container");
    const searchInput = document.getElementById("search-input");
    const categoryLinks = document.querySelectorAll(".Pcol1");
    console.log("JS NUEVO CARGADO 🚀");
    let productos = []; // aquí guardamos lo que viene del backend

/* =========================
CARGAR PRODUCTOS
========================= */
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
        productos = data;
        renderProductos(productos);
    })
    .catch(err => {
        console.error("Error cargando productos:", err);
        contenedor.innerHTML = "<p>Error cargando productos</p>";
    });

/* =========================
    EVENTOS
  ========================= */
    searchInput.addEventListener("input", aplicarFiltros);

    categoryLinks.forEach(link => {
        link.addEventListener("click", function () {
        categoryLinks.forEach(l => l.classList.remove("selected"));
        this.classList.add("selected");
        aplicarFiltros();
        });
    });

/* =========================
    FILTRADO
  ========================= */
    function aplicarFiltros() {
        const query = searchInput.value.trim().toLowerCase();
        const categoriaSeleccionada =
        document.querySelector(".Pcol1.selected")?.dataset.category || "todo";

        const filtrados = productos.filter(producto => {
        const coincideTexto = producto.nombre.toLowerCase().includes(query);
        const coincideCategoria =
        categoriaSeleccionada === "todo" ||
        producto.categoria === categoriaSeleccionada;

        return coincideTexto && coincideCategoria;
    });

    renderProductos(filtrados);
    }

/* =========================
    RENDER
  ========================= */
    function renderProductos(lista) {
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos</p>";
        return;
    }

    lista.forEach(producto => {
        contenedor.innerHTML += `
        <div class="col-md-4 mb-4" data-category="${producto.categoria}">
            <div class="card h-100">
                <img src="image/${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
                <div class="card-body">
                <h5 class="card-title">${producto.nombre}</h5>
                <p class="card-descripcion">${producto.descripcion}</p>
                <p class="card-price">$${producto.precio.toLocaleString()} COP</p>
                </div>
            </div>
        </div>
        `;
        });
        }
    });

