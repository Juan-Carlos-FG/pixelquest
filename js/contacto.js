/* PixelQuest — Validación del formulario de contacto
   (complementa la validación nativa de HTML5) */
document.addEventListener("DOMContentLoaded", function () {
  var formulario = document.getElementById("formulario-contacto");
  if (!formulario) {
    return;
  }

  var alertaExito = document.getElementById("alerta-exito");

  // Reglas de validación para cada campo
  var reglas = {
    nombre: {
      test: function (valor) {
        return valor.trim().length >= 3;
      },
      mensaje: "El nombre debe tener al menos 3 caracteres."
    },
    email: {
      test: function (valor) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
      },
      mensaje: "Introduce un correo electrónico válido (ej. nombre@dominio.com)."
    },
    asunto: {
      test: function (valor) {
        return valor !== "";
      },
      mensaje: "Selecciona un asunto."
    },
    mensaje: {
      test: function (valor) {
        return valor.trim().length >= 10;
      },
      mensaje: "El mensaje debe tener al menos 10 caracteres."
    },
    privacidad: {
      test: function (valor, campo) {
        return campo.checked;
      },
      mensaje: "Debes aceptar la política de privacidad."
    }
  };

  function validarCampo(campo) {
    var nombre = campo.name;
    var regla = reglas[nombre];
    if (!regla) {
      return true;
    }

    var error = campo.closest(".campo").querySelector(".mensaje-error");
    var correcto = regla.test(campo.value, campo);

    if (correcto) {
      campo.classList.remove("error");
      if (error) {
        error.textContent = "";
      }
    } else {
      campo.classList.add("error");
      if (error) {
        error.textContent = regla.mensaje;
        error.setAttribute("aria-live", "polite");
      }
    }
    return correcto;
  }

  // Valida en vivo al salir de cada campo
  formulario.querySelectorAll("[name]").forEach(function (campo) {
    campo.addEventListener("blur", function () {
      validarCampo(campo);
    });
    campo.addEventListener("input", function () {
      if (campo.classList.contains("error")) {
        validarCampo(campo);
      }
    });
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var campos = formulario.querySelectorAll("[name]");
    var correcto = true;

    campos.forEach(function (campo) {
      if (!validarCampo(campo)) {
        correcto = false;
      }
    });

    if (!correcto) {
      return;
    }

    if (alertaExito) {
      alertaExito.classList.add("visible");
      alertaExito.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    formulario.reset();
  });
});
