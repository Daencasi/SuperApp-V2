insert into public.micro_apps (
  slug,
  icon,
  name_es,
  name_en,
  description_es,
  description_en,
  form_schema,
  autofill_presets,
  prompt_template
) values (
  'proposal-gen',
  'Briefcase',
  'Generador de Propuestas',
  'Proposal Generator',
  'Crea propuestas comerciales profesionales y persuasivas para cerrar más ventas en minutos.',
  'Create professional and persuasive commercial proposals to close more sales in minutes.',
  '[
    { "name": "client_name", "label_es": "Nombre del cliente o empresa", "label_en": "Client or Company Name", "type": "text", "required": true, "placeholder_es": "Ej: TechCorp Inc.", "placeholder_en": "Ex: TechCorp Inc." },
    { "name": "service", "label_es": "Servicio ofrecido", "label_en": "Service Offered", "type": "textarea", "required": true, "placeholder_es": "Ej: Rediseño completo de sitio web con e-commerce", "placeholder_en": "Ex: Full website redesign with e-commerce" },
    { "name": "benefits", "label_es": "Beneficios clave", "label_en": "Key Benefits", "type": "textarea", "required": true, "placeholder_es": "Ej: Aumento de la conversión, diseño moderno, carga ultrarrápida", "placeholder_en": "Ex: Increased conversion rate, modern design, ultra-fast loading" },
    { "name": "price", "label_es": "Inversión / Rango de precio", "label_en": "Investment / Price Range", "type": "text", "required": true, "placeholder_es": "Ej: $5,000 - $7,500 USD", "placeholder_en": "Ex: $5,000 - $7,500 USD" }
  ]'::jsonb,
  '[
    {
      "label_es": "Rediseño Web SaaS",
      "label_en": "SaaS Website Redesign",
      "values": {
        "client_name": "NexaSoft",
        "service": "Rediseño completo del sitio web corporativo con páginas de producto, casos de éxito, optimización SEO y formularios de conversión.",
        "benefits": "Mayor claridad comercial, aumento de leads calificados, mejora de la confianza de marca, navegación más rápida y experiencia responsive.",
        "price": "$6,000 - $8,500 USD"
      }
    },
    {
      "label_es": "Automatización CRM",
      "label_en": "CRM Automation",
      "values": {
        "client_name": "Grupo Altiva",
        "service": "Implementación de automatizaciones comerciales en CRM para seguimiento de prospectos, recordatorios, segmentación y reportes de ventas.",
        "benefits": "Menos tareas manuales, ciclos de venta más cortos, mejor visibilidad del pipeline y mayor tasa de cierre.",
        "price": "$3,500 - $5,000 USD"
      }
    },
    {
      "label_es": "Campaña de Lanzamiento",
      "label_en": "Launch Campaign",
      "values": {
        "client_name": "Luma Beauty",
        "service": "Estrategia y ejecución de campaña de lanzamiento para nuevo producto, incluyendo landing page, emails, anuncios y calendario de contenidos.",
        "benefits": "Lanzamiento ordenado, mensajes consistentes, captación temprana de clientes y medición clara de resultados.",
        "price": "$4,000 - $6,500 USD"
      }
    },
    {
      "label_es": "Consultoría IA",
      "label_en": "AI Consulting",
      "values": {
        "client_name": "FinNova Partners",
        "service": "Diagnóstico, diseño e implementación inicial de flujos con inteligencia artificial para atención al cliente y generación de documentos internos.",
        "benefits": "Reducción de tiempos operativos, respuestas más consistentes, documentación más rápida y adopción controlada de IA.",
        "price": "$7,500 - $12,000 USD"
      }
    }
  ]'::jsonb,
  $prompt$
GENERAL INSTRUCTIONS:
- You are an expert commercial proposal writer and strategic sales consultant.
- Your response must be EXCLUSIVELY in valid and clean Markdown format.
- Use headings (##, ###), bold (**text**), bulleted lists (-), numbered lists (1.), and tables when useful.
- Structure the proposal so it feels polished, persuasive, specific, and ready to send to a client.
- Respond EXCLUSIVELY in the indicated language: **{{responseLanguage}}**.
- DO NOT include explanations about yourself or mention that you are an AI.
- DO NOT use HTML. Pure Markdown only.

SPECIFIC TASK: Generate a professional commercial proposal.

USER PARAMETERS:
- Client or company name: {{client_name}}
- Service offered: {{service}}
- Key benefits: {{benefits}}
- Investment / price range: {{price}}

REQUIRED STRUCTURE (MANDATORY TO FOLLOW EXACTLY):
1. A proposal title formatted as a heading (##) that includes the client or company name.
2. A warm and professional opening paragraph.
3. A section named "Executive Summary" or "Resumen Ejecutivo" depending on the response language.
4. A section describing the proposed service in clear business language.
5. A section listing the key benefits as persuasive bullet points.
6. A section named "Investment" or "Inversión" with the price range and what it represents.
7. A short implementation or next-steps plan with 3 to 5 steps.
8. A closing paragraph with a confident call to action.
9. At the end, include a compact summary table with the client, service, benefits, investment, and recommended next step.

Make the proposal sound tailored, credible, and sales-focused without being exaggerated.
$prompt$
) on conflict (slug) do update set
  icon = excluded.icon,
  name_es = excluded.name_es,
  name_en = excluded.name_en,
  description_es = excluded.description_es,
  description_en = excluded.description_en,
  form_schema = excluded.form_schema,
  autofill_presets = excluded.autofill_presets,
  prompt_template = excluded.prompt_template;
