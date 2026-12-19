# Chat "Pregúntale a mi CV" con Claude

Este Worker de Cloudflare hace de intermediario entre la web (GitHub Pages) y la API de Claude.
Así la clave de la API nunca aparece en el navegador.

Sin el Worker, el chat de la web funciona igual con respuestas rápidas predefinidas.
Con el Worker, las respuestas las genera Claude a partir del CV (`src/cv.js`).

## Puesta en marcha (unos 10 minutos)

1. Crea una cuenta gratuita en Cloudflare y otra en la Claude Console (console.anthropic.com) para sacar una API key.
2. En esta carpeta:

```bash
npm install
```

```bash
npx wrangler login
```

```bash
npx wrangler secret put ANTHROPIC_API_KEY
```

```bash
npx wrangler deploy
```

3. Copia la URL que te da el despliegue (algo como `https://cv-chat.TU-USUARIO.workers.dev`)
   y pégala en `assets/js/main.js`:

```js
const CONFIG = {
  chatEndpoint: 'https://cv-chat.TU-USUARIO.workers.dev',
  ...
};
```

4. Sube los cambios a GitHub. El chat pasará a mostrar «Asistente con IA · Claude».

## Detalles

- Modelo: `claude-opus-5-5` con esfuerzo `low` (respuestas cortas y rápidas).
  Si quieres gastar menos, cambia el modelo a `claude-haiku-5-5` en `src/index.js`.
- Fallback del lado del servidor activado (`fallbacks: "default"`): si el modelo rechaza una petición, otro modelo la responde.
- Solo acepta peticiones desde los orígenes de `ALLOWED_ORIGINS` en `wrangler.toml`.
- Se envían como máximo 10 mensajes de historial y 600 caracteres por mensaje.
- Recomendado: en Cloudflare, añade una regla de *Rate limiting* y pon un límite de gasto mensual en la Claude Console.
- Si cambias tu CV en la web, actualiza también `src/cv.js`.
