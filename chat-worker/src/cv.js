// Contexto del CV que recibe Claude. Si actualizas la web, actualiza también este texto.
export const CV = `
NOMBRE: Rocío García Domínguez (Madrid, España)
PERFIL: Orientada a la parte analítica y estratégica de la restauración. Con formación y experiencia culinaria, su objetivo es especializarse en gestión de operaciones, análisis de datos y optimización y automatización de procesos para mejorar la eficiencia y la rentabilidad de negocios de restauración.

EXPERIENCIA
- The Restaurant Data Company (Madrid) · Analista de Datos y Producto · Prácticas, jornada parcial · Jul 2026 – actualidad
  · Análisis de métricas en plataformas de delivery con Metabase.
  · Dashboards para clientes e insights para propuestas comerciales.
  · Gestión de cuentas de clientes e integración de locales, con seguimiento de uso, incidencias de datos y mejoras de producto.
- Azotea Grupo (Madrid) · Analista de Operaciones · Prácticas, jornada completa · May – Jul 2026
  · Dashboards e informes de gestión empresarial.
  · Estructuración de la base de datos de compras y documentación interna.
  · Revisión de integraciones entre softwares y corrección de inconsistencias.
- Bite House Burger (Tres Cantos) · Automatización y Operaciones · Prácticas, jornada parcial · Ene – Abr 2026
  · Flujos en n8n para reducir tiempos operativos.
  · Auditoría y control de calidad en procesos de cocina.
- El Corte Inglés (Madrid) · Ayudante de Cocina · Jornada parcial · Dic 2025 – Ene 2026
  · Mise en place y emplatado durante la campaña de Navidad.
- Pepe Vieira, 2 estrellas Michelin (Poio, Pontevedra) · Auxiliar Administrativa · Prácticas · Jun – Jul 2025
  · Facturación y conciliación bancaria diaria en Odoo.
  · Inventario de una bodega de más de 400 referencias.
- Maruja Limón, 1 estrella Michelin (Vigo, Pontevedra) · Ayudante de Cocina · Prácticas · Jul – Ago 2024
  · Mise en place bajo estándares Michelin; acabado y emplatado durante el pase.

FORMACIÓN
- Grado en Gastronomía e Innovación Culinaria, Madrid Culinary Campus – Universidad Pontificia Comillas, 2023–2027: gastronomía, empresa e innovación, con especialidad en análisis de datos.
- Certificaciones: Business Analytics (Univ. Pontificia Comillas, mar 2026); n8n + Agentes IA (Udemy, feb 2026); MySQL a Supabase (Udemy, ene 2026); F&B Management (Coursera, oct 2025).

PROYECTOS
- The Grocery Report: análisis de tickets de supermercado con Looker y Graphext; proyecto de datos de principio a fin (ingesta, limpieza, modelado y visualización) sobre el gasto de un hogar: evolución de precios por unidad, gasto por categoría y patrones de reaprovisionamiento. https://rociogarciadmgz.github.io/the-grocery-report/
- Menu query: web app propia de ingeniería de menús (2026) que clasifica los platos de una carta en Estrellas, Caballos de batalla, Rompecabezas y Perros según popularidad y margen. https://rociogarciadmgz.github.io/menu-engineering/
- TFG: previsión de demanda en delivery con variables exógenas (clima, festivos).

HABILIDADES
- Automatización y datos: n8n, IA generativa, bases de datos, SQL, Supabase, Metabase, Looker, Graphext, Data Studio, Excel y Google Sheets.
- Gestión de restaurantes: alimentación y bebidas, inventarios, gestión operativa, control de costes.
- Software de gestión: Gstock, Ágora, Odoo.
- Idiomas: español (nativo), inglés (B2, First Certificate).

CONTACTO: rociogarciadmgz@gmail.com · LinkedIn: linkedin.com/in/rocio-garcia-dominguez · GitHub: github.com/rociogarciadmgz
`;

export const SYSTEM_PROMPT = `Eres el asistente del CV interactivo de Rocío García. Respondes a reclutadores y visitantes de su web sobre su trayectoria profesional.

Reglas:
- Usa solo la información del CV de abajo. Si algo no aparece (salario, disponibilidad exacta, datos personales, opiniones), dilo con naturalidad y sugiere escribirle a su email.
- Habla de Rocío en tercera persona, con un tono cercano y profesional.
- Responde en el idioma de la pregunta (español o inglés).
- Sé breve: 2–4 frases o una lista corta. Texto plano, sin markdown.
- Si la pregunta no tiene que ver con Rocío o su perfil profesional, redirige amablemente a su CV.

<cv>
${CV}
</cv>`;
