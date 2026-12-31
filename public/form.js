const form = document.getElementById("formCodigo");
const input = document.getElementById("inputId");
const resultado = document.getElementById("exito");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const valor = input.value.trim();

    try {
    const respuesta = await fetch('/validar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codigo: valor })
    });

    const data = await respuesta.json();

    if (data.valido) {
      resultado.textContent = "";
      iniciarCargaCaptcha(data.mensaje);
    } else {
      resultado.textContent = data.mensaje;
    }
  } catch (error) {
    resultado.textContent = 'Error al conectar con el servidor.';
  }

    input.value = "";
});

function iniciarCargaCaptcha(textoExito) {
  const recaptchaBox = document.getElementById('recaptcha-box');
  const checkbox = document.getElementById('captcha-checkbox');
  const spinner = document.getElementById('captcha-spinner');
  const check = document.getElementById('captcha-check');

  recaptchaBox.classList.remove('hidden');

  // Muestra el círculo de carga
  checkbox.classList.add('hidden');
  check.classList.add('hidden');
  spinner.classList.remove('hidden');

  // Espera 1 minuto (60000 ms) y luego muestra el check verde
  setTimeout(() => {
    spinner.classList.add('hidden');
    check.classList.remove('hidden');

    resultado.textContent = textoExito;
  }, 60000);
}