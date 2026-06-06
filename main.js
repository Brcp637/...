const boton = document.getElementById("btnMensaje");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
  mensaje.innerText = "¡Ya estás usando JavaScript! ";
});