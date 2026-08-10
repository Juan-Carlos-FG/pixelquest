<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes"/>

  <!-- Plantilla raíz: transforma datos.xml en el catálogo visible -->
  <xsl:template match="/">
    <xsl:variable name="total" select="count(/catalogo/producto)"/>
    <xsl:variable name="disponibles" select="count(/catalogo/producto[stock &gt; 0 and disponible = 'true'])"/>

    <p class="catalogo-meta">
      <xsl:text>Mostrando </xsl:text>
      <xsl:value-of select="$total"/>
      <xsl:text> productos de nuestro catálogo, </xsl:text>
      <xsl:value-of select="$disponibles"/>
      <xsl:text> disponibles para compra inmediata.</xsl:text>
    </p>

    <div class="catalogo-grid">
      <!-- Ordena los productos alfabéticamente por nombre -->
      <xsl:for-each select="/catalogo/producto">
        <xsl:sort select="nombre"/>

        <article class="producto-card">
          <div class="producto-icono" aria-hidden="true">
            <xsl:value-of select="icono"/>
          </div>

          <header class="producto-cabecera">
            <h3 class="producto-nombre">
              <xsl:value-of select="nombre"/>
            </h3>
            <span class="badge producto-categoria">
              <xsl:value-of select="categoria"/>
            </span>
          </header>

          <p class="producto-anio">
            <xsl:text>Año: </xsl:text>
            <xsl:value-of select="anio"/>
          </p>

          <p class="producto-descripcion">
            <xsl:value-of select="descripcion"/>
          </p>

          <footer class="producto-pie">
            <p class="producto-precio">
              <xsl:choose>
                <!-- Si hay descuento, muestra precio anterior tachado y precio final -->
                <xsl:when test="descuento &gt; 0">
                  <span class="precio-anterior">
                    <xsl:text>$</xsl:text>
                    <xsl:value-of select="format-number(precio, '#,##0.00')"/>
                  </span>
                  <span class="precio-final">
                    <xsl:text>$</xsl:text>
                    <xsl:value-of select="format-number(precio * (100 - descuento) div 100, '#,##0.00')"/>
                  </span>
                  <span class="badge badge-descuento">
                    <xsl:text>-</xsl:text>
                    <xsl:value-of select="descuento"/>
                    <xsl:text>%</xsl:text>
                  </span>
                </xsl:when>
                <xsl:otherwise>
                  <span class="precio-final">
                    <xsl:text>$</xsl:text>
                    <xsl:value-of select="format-number(precio, '#,##0.00')"/>
                  </span>
                </xsl:otherwise>
              </xsl:choose>
            </p>

            <xsl:choose>
              <xsl:when test="stock &gt; 0 and disponible = 'true'">
                <span class="badge stock-disponible">
                  <xsl:text>Disponible</xsl:text>
                </span>
              </xsl:when>
              <xsl:otherwise>
                <span class="badge stock-agotado">
                  <xsl:text>Agotado</xsl:text>
                </span>
              </xsl:otherwise>
            </xsl:choose>
          </footer>
        </article>

      </xsl:for-each>
    </div>
  </xsl:template>

</xsl:stylesheet>
