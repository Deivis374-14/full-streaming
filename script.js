function comprar(servicio) {
  const numero = "573218314345"; // Tu WhatsApp
  const mensaje = `Hola, quiero comprar ${servicio}`;
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

let carrito = [];

function agregarCarrito(servicio, precio) {
  carrito.push({servicio, precio});
  mostrarCarrito();
  alert(`✅ ${servicio} agregado al carrito`);
}

function mostrarCarrito() {
  const lista = document.getElementById("listaCarrito");
  const total = document.getElementById("total");
  lista.innerHTML = "";
  let suma = 0;

  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.servicio} - $${item.precio}`;
    lista.appendChild(li);
    suma += item.precio;
  });

  total.textContent = `Total: $${suma}`;
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert("⚠️ El carrito está vacío");
    return;
  }
  const numero = "573218314345"; // Tu WhatsApp
  let mensaje = "Hola, quiero comprar:\n";
  carrito.forEach(item => mensaje += `- ${item.servicio} ($${item.precio})\n`);
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}
