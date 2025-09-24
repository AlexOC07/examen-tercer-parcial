document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario-contacto");
  const mensajeExito = document.getElementById("mensaje-exito");

  mensajeExito.textContent = "";
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    if (
      formulario.nombre.value.trim() === "" ||
      formulario.email.value.trim() === "" ||
      formulario.motivo.value === "" ||
      formulario.mensaje.value.trim() === ""
    ) {
      formulario.classList.remove("was-validated");
      mensajeExito.textContent = "";
      alert("🚫 Por favor completa todos los campos antes de enviar.");
      return;
    }

    formulario.classList.add("was-validated");
    mensajeExito.textContent = "✔️ Tu mensaje fue enviado correctamente.";
    formulario.reset();
  });
});
