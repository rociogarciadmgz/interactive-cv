# Mejoras de la web (diciembre 2026)

## Qué se ha hecho

**Estructura**
- El CSS y el JS ya no están dentro del HTML: `assets/css/styles.css` y `assets/js/main.js`. Es más fácil de mantener.

**Interactividad nueva**
1. **Proyectos primero**: la sección de Proyectos va antes que Experiencia y Formación.
2. **Buscador con Ctrl/⌘ + K**: ir a secciones, cambiar idioma, copiar email, descargar el CV, abrir proyectos.
3. **Descargar CV (PDF)**: descarga tu CV real en el idioma de la web (`assets/cv/`).
4. **Barra de progreso de lectura** arriba.
5. **Línea de tiempo** en Experiencia, **tarjetas de proyecto con inclinación 3D** y **botones magnéticos**.
6. **Contenido actualizado con el CV en PDF**: Menu query, Looker, Graphext, Odoo, gestión de cuentas en TRDC y First Certificate.

**Calidad**
- SEO: título descriptivo, meta description, Open Graph (buena vista previa al compartir en LinkedIn/WhatsApp), datos estructurados `Person` y favicon.
- Accesibilidad: ya se puede hacer zoom en el móvil, las experiencias se abren con el teclado (Enter/Espacio), se respeta «reducir movimiento» y el cursor personalizado desaparece en los campos de texto.
- El idioma se recuerda entre visitas y, la primera vez, se elige según el navegador.
- Enlace a GitHub en el pie y `rel="noopener"` en los enlaces externos.

## Para completar tú
- **Imagen para compartir**: crea una imagen de 1200×630 (`assets/og.png`) y añade `<meta property="og:image" ...>`.

## Ideas para más adelante
- **Asistente «Pregúntale a mi CV»** con IA, cuando la web tenga más contenido.
- **Dashboard en vivo** de *The Grocery Report* incrustado en la web (gráficos pequeños con tus datos reales).
- **Sección «Casos»**: 2–3 tarjetas con problema → qué hice → resultado (con números: % de tiempo ahorrado con n8n, etc.). Es lo que más miran los reclutadores.
- **Analítica de eventos** en Google Analytics: clics en «Descargar CV» y en «Ver proyecto».
