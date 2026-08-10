/* PixelQuest — Carga datos.xml y lo transforma con catalogo.xsl
   usando XSLTProcessor para generar el catálogo en catalog.html */
(function () {
  "use strict";

  var destino = document.getElementById("catalogo");
  if (!destino) {
    return;
  }

  destino.innerHTML = '<p class="estado">Cargando catálogo…</p>';

  // Carga un archivo mediante XMLHttpRequest (funciona en GitHub Pages)
  function cargar(url) {
    return new Promise(function (resolver, rechazar) {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", url, true);
      xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolver(xhr);
          } else {
            rechazar(new Error("No se pudo cargar " + url + " (estado " + xhr.status + ")"));
          }
        }
      };
      xhr.onerror = function () {
        rechazar(new Error("Error de red al cargar " + url));
      };
      xhr.send();
    });
  }

  // Convierte la respuesta en documento XML (con respaldo al tipo MIME)
  function aDocumentoXML(respuesta) {
    if (respuesta.responseXML) {
      return respuesta.responseXML;
    }
    return new DOMParser().parseFromString(respuesta.responseText, "application/xml");
  }

  function mostrarError(mensaje) {
    destino.innerHTML = '<p class="estado">No se pudo generar el catálogo: ' + mensaje + "</p>";
  }

  Promise.all([cargar("xml/datos.xml"), cargar("xml/catalogo.xsl")])
    .then(function (respuestas) {
      var datos = aDocumentoXML(respuestas[0]);
      var hoja = aDocumentoXML(respuestas[1]);

      if (!datos || !hoja) {
        mostrarError("los documentos XML no son válidos.");
        return;
      }

      if (window.XSLTProcessor) {
        var procesador = new XSLTProcessor();
        procesador.importStylesheet(hoja);
        var fragmento = procesador.transformToFragment(datos, document);
        destino.innerHTML = "";
        destino.appendChild(fragmento);
      } else {
        // Navegador antiguo sin soporte XSLT
        destino.innerHTML =
          '<p class="estado">Tu navegador no soporta XSLT. Prueba con un navegador actualizado.</p>';
      }
    })
    .catch(function (error) {
      if (window.location.protocol === "file:") {
        mostrarError(
          "estás abriendo el archivo directamente (protocolo file://). " +
            "El navegador bloquea la carga de XML por seguridad. " +
            "Abre el sitio a través de GitHub Pages o con un servidor local (por ejemplo: python -m http.server)."
        );
      } else {
        mostrarError(error.message);
      }
    });
})();
