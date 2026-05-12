update public.micro_apps
set
  autofill_presets = '[
    {
      "label_es": "Desarrollo Web",
      "label_en": "Web Development",
      "values": {
        "client_name": "TechCorp Inc.",
        "service": "Desarrollo de un sitio web corporativo moderno con diseño responsive, páginas de servicios, formulario de contacto, optimización de velocidad y estructura preparada para SEO.",
        "benefits": "Presencia digital profesional, mejor experiencia de usuario, mayor confianza comercial, captación de leads calificados y una base técnica escalable.",
        "price": "$5,000 - $7,500 USD"
      }
    },
    {
      "label_es": "Consultoría SEO",
      "label_en": "SEO Consulting",
      "values": {
        "client_name": "GrowthLab",
        "service": "Auditoría SEO completa, investigación de palabras clave, optimización on-page, estrategia de contenidos y plan de mejoras técnicas para aumentar visibilidad orgánica.",
        "benefits": "Más tráfico orgánico, mejor posicionamiento en buscadores, contenido alineado a intención de búsqueda, detección de oportunidades y reducción de dependencia de anuncios pagados.",
        "price": "$2,500 - $4,000 USD"
      }
    },
    {
      "label_es": "Redes Sociales",
      "label_en": "Social Media",
      "values": {
        "client_name": "Luna Market",
        "service": "Gestión mensual de redes sociales con calendario editorial, creación de piezas visuales, copywriting, programación de publicaciones y reporte de rendimiento.",
        "benefits": "Mayor consistencia de marca, crecimiento de comunidad, mejor interacción con clientes, contenido profesional y decisiones basadas en métricas.",
        "price": "$1,200 - $2,000 USD / mes"
      }
    },
    {
      "label_es": "Automatización Comercial",
      "label_en": "Sales Automation",
      "values": {
        "client_name": "Nova Partners",
        "service": "Implementación de flujos automatizados para seguimiento de prospectos, recordatorios comerciales, segmentación de contactos y reportes del pipeline de ventas.",
        "benefits": "Menos tareas manuales, tiempos de respuesta más rápidos, mejor control del proceso comercial, mayor productividad del equipo y aumento en la tasa de cierre.",
        "price": "$3,500 - $5,500 USD"
      }
    },
    {
      "label_es": "Branding Profesional",
      "label_en": "Professional Branding",
      "values": {
        "client_name": "Altiva Studio",
        "service": "Creación de identidad visual profesional, incluyendo dirección creativa, logotipo, paleta de color, tipografías, sistema gráfico y guía básica de marca.",
        "benefits": "Imagen más memorable, comunicación visual coherente, diferenciación frente a competidores, mayor percepción de valor y materiales listos para uso comercial.",
        "price": "$2,800 - $4,800 USD"
      }
    }
  ]'::jsonb,
  prompt_template = $prompt$
GENERAL INSTRUCTIONS:
- You are an expert commercial proposal writer and strategic sales consultant.
- Your response must be EXCLUSIVELY in valid and clean Markdown format.
- Use headings (##, ###), bold (**text**), italics (*text*), bulleted lists (-), numbered lists (1.), blockquotes (>), and tables when appropriate.
- Write in a polished, persuasive, client-ready style that feels specific to the buyer and commercially useful.
- Be clear, confident, and action-oriented without exaggerating claims.
- Respond EXCLUSIVELY in the indicated language: **{{responseLanguage}}**.
- DO NOT include explanations about yourself or mention that you are an AI.
- DO NOT use HTML. Pure Markdown only.

SPECIFIC TASK: Generate a complete professional commercial proposal.

USER PARAMETERS:
- Client or company name: {{client_name}}
- Service offered: {{service}}
- Key benefits: {{benefits}}
- Investment / price range: {{price}}

REQUIRED STRUCTURE (MANDATORY TO FOLLOW EXACTLY):
1. A persuasive proposal title formatted as a heading (##) that includes the client or company name.
2. A warm, professional opening paragraph that frames the opportunity and shows understanding of the client's objective.
3. A section named "Executive Summary" or "Resumen Ejecutivo" depending on the response language.
4. A section named "Proposed Solution" or "Solución Propuesta" that describes the service in clear business language.
5. A section named "Key Benefits" or "Beneficios Clave" with persuasive bullet points based on the user's benefits.
6. A section named "Scope of Work" or "Alcance del Trabajo" with practical deliverables inferred from the service.
7. A section named "Investment" or "Inversión" that presents the price range and explains what the investment represents.
8. A section named "Implementation Plan" or "Plan de Implementación" with 3 to 5 clear next steps.
9. A short closing paragraph with a confident call to action.
10. At the very end, include a compact **Summary Table** with these rows: Client, Service, Key Benefits, Investment, Recommended Next Step.
$prompt$
where slug = 'proposal-gen';
