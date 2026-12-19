# Mejoras de la web (diciembre 2026)

## Qué se ha hecho

**Estructura**
- El CSS y el JS ya no están dentro del HTML: `assets/css/styles.css` y `assets/js/main.js`. Es más fácil de mantener.

**Interactividad nueva**
1. **Chat «Pregúntale a mi CV»** (botón flotante y botón del hero). Funciona ya con respuestas locales; si despliegas `chat-worker/`, responde Claude (ver `chat-worker/README.md`).
2. **Demo de ingeniería de menús** en Proyectos: dos controles (popularidad y margen) mueven un punto por la matriz Estrella / Caballo / Rompecabezas / Perro y dan una recomendación.
3. **Filtro por habilidad**: al pulsar n8n, Metabase, Gestión operativa, Alimentación y bebidas o Inventarios, se resaltan las experiencias donde se usó.
4. **Buscador con Ctrl/⌘ + K**: ir a secciones, cambiar tema o idioma, copiar email, descargar el CV, abrir proyectos.
5. **Modo oscuro** (recuerda la elección y respeta el ajuste del sistema).
6. **Cifras animadas** en el hero: 6 experiencias, 3★ Michelin, 4 certificaciones, 400+ referencias.
7. **Descargar CV (PDF)**: imprime una versión limpia de la web (sin menú, chat ni animaciones, con todas las experiencias abiertas).
8. **Barra de progreso de lectura** arriba.

**Calidad**
- SEO: título descriptivo, meta description, Open Graph (buena vista previa al compartir en LinkedIn/WhatsApp), datos estructurados `Person` y favicon.
- Accesibilidad: ya se puede hacer zoom en el móvil, las experiencias se abren con el teclado (Enter/Espacio), se respeta «reducir movimiento» y el cursor personalizado desaparece en los campos de texto.
- El idioma se recuerda entre visitas y, la primera vez, se elige según el navegador.
- Enlace a GitHub en el pie y `rel="noopener"` en los enlaces externos.

## Para completar tú
- **Filtro por habilidad**: solo está conectado a las habilidades que aparecen en el texto de cada experiencia. Si usaste SQL, Gstock, Odoo, etc. en alguna, añádelo en el atributo `data-skills` de esa experiencia en `index.html` y pon `data-skill="sql"` (por ejemplo) en la etiqueta de la habilidad.
- **Imagen para compartir**: crea una imagen de 1200×630 (`assets/og.png`) y añade `<meta property="og:image" ...>`.

## Ideas para más adelante
- **Dashboard en vivo** de *The Grocery Report* incrustado en la web (gráficos pequeños con tus datos reales).
- **Sección «Casos»**: 2–3 tarjetas con problema → qué hice → resultado (con números: % de tiempo ahorrado con n8n, etc.). Es lo que más miran los reclutadores.
- **Carta de presentación con IA**: un botón en el chat que, a partir de la oferta que pegue el reclutador, explique en qué encaja tu perfil (usa el mismo Worker).
- **Analítica de eventos** en Google Analytics: clics en «Descargar CV», preguntas al chat y uso de la demo.
