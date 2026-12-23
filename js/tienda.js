
let carrito = [];

const contenedorProductos = document.getElementById("productos");
const contenedorCategorias = document.getElementById("categorias");
const detallePedido = document.getElementById("detalle-pedido");
const cantidadCarrito = document.getElementById("cantidad-carrito");
const botonWhatsApp = document.getElementById("enviar-whatsapp");
const botonVerCarrito = document.getElementById("ver-carrito");

const numeroWhatsApp = "5493513470868";

let categoriaActual = "todos";

// MOSTRAR CATEGORÍAS
function mostrarCategorias() {
  contenedorCategorias.innerHTML = "";

  categorias.forEach(categoria => {
    const boton = document.createElement("button");

    boton.textContent = categoria.nombre;
    boton.className = "categoria";

    if (categoria.id === categoriaActual) {
      boton.classList.add("activa");
    }

    boton.addEventListener("click", () => {
      categoriaActual = categoria.id;
      mostrarCategorias();
      mostrarProductos();
    });

    contenedorCategorias.appendChild(boton);
  });
}

// MOSTRAR PRODUCTOS
function mostrarProductos() {
  contenedorProductos.innerHTML = "";

  const productosFiltrados = categoriaActual === "todos"
    ? productos
    : productos.filter(producto => producto.categoria === categoriaActual);

  if (productosFiltrados.length === 0) {
    contenedorProductos.innerHTML = "<p>Próximamente agregaremos productos.</p>";
    return;
  }

  productosFiltrados.forEach(producto => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "producto";

    const imagen = producto.imagen
      ? `<img src="${producto.imagen}" alt="${producto.nombre}">`
      : "";

    tarjeta.innerHTML = `
      ${imagen}
      <h3>${producto.nombre}</h3>
      <p>${producto.descripcion}</p>
      <p class="precio">
        ${producto.precio > 0
          ? "$" + producto.precio.toLocaleString("es-AR")
          : "Precio a consultar"}
      </p>
      <button class="btn" type="button" ${producto.precio <= 0 ? "disabled" : ""}>
        Agregar al pedido
      </button>
    `;

    const boton = tarjeta.querySelector("button");

    boton.addEventListener("click", () => {
      agregarAlCarrito(producto.id);
    });

    contenedorProductos.appendChild(tarjeta);
  });
}

// AGREGAR AL CARRITO
function agregarAlCarrito(id) {
  const producto = productos.find(item => item.id === id);

  if (!producto || producto.precio <= 0) return;

  const existente = carrito.find(item => item.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      ...producto,
      cantidad: 1
    });
  }

  mostrarCarrito();
}

// MOSTRAR CARRITO
function mostrarCarrito() {
  detallePedido.innerHTML = "";

  if (carrito.length === 0) {
    detallePedido.innerHTML = "<p>Tu pedido está vacío por ahora.</p>";
  }

  let total = 0;
  let cantidad = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    cantidad += item.cantidad;

    const fila = document.createElement("div");
    fila.className = "carrito-item";

    fila.innerHTML = `
      <span>${item.nombre} x ${item.cantidad}</span>
      <span>$${subtotal.toLocaleString("es-AR")}</span>
      <button type="button" aria-label="Quitar ${item.nombre}">Quitar</button>
    `;

    fila.querySelector("button").addEventListener("click", () => {
      quitarDelCarrito(item.id);
    });

    detallePedido.appendChild(fila);
  });

  const totalElemento = document.createElement("h3");
  totalElemento.textContent =
    "Total: $" + total.toLocaleString("es-AR");

  detallePedido.appendChild(totalElemento);

  cantidadCarrito.textContent = cantidad;
}

// QUITAR PRODUCTOS
function quitarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  mostrarCarrito();
}

// IR AL PEDIDO
botonVerCarrito.addEventListener("click", () => {
  document.getElementById("pedido").scrollIntoView({
    behavior: "smooth"
  });
});

// ENVIAR PEDIDO POR WHATSAPP
botonWhatsApp.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Todavía no agregaste productos a tu pedido.");
    return;
  }

  let mensaje = "¡Hola! Quiero realizar este pedido en Manjar Saludable:\n\n";

  let total = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    mensaje += `• ${item.nombre} x ${item.cantidad} = $${subtotal.toLocaleString("es-AR")}\n`;
  });

  mensaje += `\nTotal: $${total.toLocaleString("es-AR")}`;
  mensaje += "\n\nQuisiera coordinar la entrega o el retiro. ¡Gracias!";

  const enlace = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

  window.open(enlace, "_blank");
});

// INICIAR TIENDA
mostrarCategorias();
mostrarProductos();
mostrarCarrito();
