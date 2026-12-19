// Muestra el aviso de "mensaje enviado" en contacto.html.
// FormSubmit nos devuelve a contacto.html?enviado=true después de enviar.

const formMessage = () => {
  const message = document.getElementById('contact-success');
  if (!message) return;

  // Lee los parámetros de la URL (lo que va después del ?)
  const params = new URLSearchParams(window.location.search);

  if (params.get('enviado') === 'true') {
    message.hidden = false;
  }
};

export default formMessage;
