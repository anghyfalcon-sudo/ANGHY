function mostrarConsejo() {
  const consejos = [
    "Actualiza tu antivirus cada semana.",
    "Nunca abras enlaces sospechosos.",
    "Escanea cualquier USB que conectes.",
    "Haz copias de seguridad regularmente.",
    "Usa contraseñas de mínimo 12 caracteres.",
    "Activa la verificación en dos pasos.",
    "No descargues programas de páginas no oficiales."
  ];

  const aleatorio = Math.floor(Math.random() * consejos.length);
  const mensaje = document.getElementById("mensaje");

  mensaje.style.opacity = "0";

  setTimeout(() => {
    mensaje.textContent = consejos[aleatorio];
    mensaje.style.opacity = "1";
  }, 300);

  mensaje.style.transition = "opacity .5s";
}
