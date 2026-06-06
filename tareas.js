const btnAgregar = document.getElementById("btnAgregar");
const input = document.getElementById("inputTarea");
const lista = document.getElementById("listaTareas");

btnAgregar.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") {
    alert("Escribe una tarea");
    return;
  }

  const li = document.createElement("li");
  li.innerText = texto;

  // eliminar tarea al hacer click
  li.addEventListener("click", () => {
    li.remove();
  });

  lista.appendChild(li);

  input.value = "";
});