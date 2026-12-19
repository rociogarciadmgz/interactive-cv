import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "./cv.js";

const MAX_MESSAGES = 10;     // historial máximo que se envía a Claude
const MAX_CHARS = 600;       // longitud máxima de cada mensaje

function corsHeaders(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim());
  return {
    "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : allowed[0] || "",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

// Deja solo mensajes válidos, alternando user/assistant y empezando por user.
function sanitize(messages) {
  if (!Array.isArray(messages)) return [];
  const clean = messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS).trim() }))
    .filter((m) => m.content)
    .slice(-MAX_MESSAGES);
  while (clean.length && clean[0].role !== "user") clean.shift();
  return clean;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "Método no permitido" }, 405, cors);
    if (!cors["Access-Control-Allow-Origin"] || cors["Access-Control-Allow-Origin"] !== origin) {
      return json({ error: "Origen no permitido" }, 403, cors);
    }

    let body;
    try { body = await request.json(); } catch { return json({ error: "JSON no válido" }, 400, cors); }
    const messages = sanitize(body.messages);
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return json({ error: "Falta la pregunta" }, 400, cors);
    }

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

    try {
      const response = await client.beta.messages.create({
        model: "claude-opus-5-5",
        max_tokens: 2048,
        output_config: { effort: "low" },          // chat corto: respuestas rápidas y baratas
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",                       // si el modelo rechaza, otro modelo continúa
        system: SYSTEM_PROMPT,
        messages,
      });

      if (response.stop_reason === "refusal") {
        return json({ reply: "Prefiero no responder a eso. ¿Te cuento algo sobre la experiencia o los proyectos de Rocío?" }, 200, cors);
      }

      const reply = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("")
        .trim();

      return json({ reply }, 200, cors);
    } catch (err) {
      if (err instanceof Anthropic.RateLimitError) return json({ error: "Demasiadas peticiones, prueba en un momento" }, 429, cors);
      if (err instanceof Anthropic.APIError) return json({ error: "Error de la API" }, 502, cors);
      return json({ error: "Error interno" }, 500, cors);
    }
  },
};
