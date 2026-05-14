document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleButton && navLinks) {
    toggleButton.addEventListener('click', () => {
      navLinks.classList.toggle('nav-open');
    });
  }

  const form = document.getElementById('registroForm');
  const errorText = document.getElementById('formError');

  function isBlank(value) {
    return !value || value.trim().length === 0;
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  if (form && errorText) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      errorText.textContent = '';

      const fields = [
        { id: 'nombre', label: 'Nombre completo' },
        { id: 'correo', label: 'Correo electrónico' },
        { id: 'empresa', label: 'Empresa' },
        { id: 'telefono', label: 'Teléfono' },
        { id: 'mensaje', label: 'Mensaje' }
      ];

      for (const field of fields) {
        const input = document.getElementById(field.id);
        if (isBlank(input.value)) {
          errorText.textContent = `Por favor, completa correctamente el campo: ${field.label}.`;
          input.focus();
          return;
        }
      }

      const correo = document.getElementById('correo').value;
      if (!validateEmail(correo)) {
        errorText.textContent = 'Ingresa un correo electrónico válido sin espacios.';
        document.getElementById('correo').focus();
        return;
      }

      form.submit();
    });
  }
});
