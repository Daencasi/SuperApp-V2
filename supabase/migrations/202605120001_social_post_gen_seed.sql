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
  'social-post-gen',
  'Megaphone',
  'Generador de Posts para Redes',
  'Social Post Generator',
  'Crea publicaciones listas para redes sociales con gancho, copy, hashtags y llamada a la accion.',
  'Create ready-to-publish social media posts with hooks, copy, hashtags, and calls to action.',
  '[
    { "name": "topic", "label_es": "Tema o idea principal", "label_en": "Main topic or idea", "type": "textarea", "required": true, "rows": 4, "placeholder_es": "Ej: Lanzamiento de una nueva agenda digital para emprendedores", "placeholder_en": "Ex: Launch of a new digital planner for entrepreneurs" },
    { "name": "platform", "label_es": "Red social", "label_en": "Social platform", "type": "select", "options_es": ["Instagram", "LinkedIn", "Facebook", "X/Twitter", "TikTok"], "options_en": ["Instagram", "LinkedIn", "Facebook", "X/Twitter", "TikTok"], "required": true },
    { "name": "objective", "label_es": "Objetivo", "label_en": "Objective", "type": "select", "options_es": ["Educar", "Vender", "Inspirar", "Generar interaccion", "Anunciar"], "options_en": ["Educate", "Sell", "Inspire", "Drive engagement", "Announce"], "required": true },
    { "name": "tone", "label_es": "Tono", "label_en": "Tone", "type": "select", "options_es": ["Profesional", "Cercano", "Divertido", "Inspirador", "Urgente"], "options_en": ["Professional", "Friendly", "Playful", "Inspirational", "Urgent"], "required": true },
    { "name": "audience", "label_es": "Audiencia objetivo", "label_en": "Target audience", "type": "text", "required": true, "placeholder_es": "Ej: Emprendedores digitales, coaches, tiendas online", "placeholder_en": "Ex: Digital entrepreneurs, coaches, online stores" },
    { "name": "include_hashtags", "label_es": "Incluir hashtags", "label_en": "Include hashtags", "type": "toggle", "required": false, "defaultValue": "true" }
  ]'::jsonb,
  '[
    {
      "label_es": "Lanzamiento SaaS",
      "label_en": "SaaS Launch",
      "values": {
        "topic": "Lanzamiento de una herramienta SaaS que automatiza reportes semanales para equipos de marketing.",
        "platform": "LinkedIn",
        "objective": "Anunciar",
        "tone": "Profesional",
        "audience": "Directores de marketing, founders B2B y equipos de crecimiento",
        "include_hashtags": true
      }
    },
    {
      "label_es": "Promo E-commerce",
      "label_en": "E-commerce Promo",
      "values": {
        "topic": "Promocion de fin de semana con 25% de descuento en una tienda online de skincare natural.",
        "platform": "Instagram",
        "objective": "Vender",
        "tone": "Cercano",
        "audience": "Mujeres de 25 a 40 anos interesadas en cuidado personal consciente",
        "include_hashtags": true
      }
    },
    {
      "label_es": "Tip Educativo",
      "label_en": "Educational Tip",
      "values": {
        "topic": "Tres errores comunes al crear contenido para redes sociales y como evitarlos.",
        "platform": "TikTok",
        "objective": "Educar",
        "tone": "Divertido",
        "audience": "Creadores de contenido, freelancers y pequenos negocios",
        "include_hashtags": true
      }
    },
    {
      "label_es": "Marca Personal",
      "label_en": "Personal Brand",
      "values": {
        "topic": "Reflexion sobre la importancia de publicar con consistencia incluso cuando el crecimiento es lento.",
        "platform": "X/Twitter",
        "objective": "Inspirar",
        "tone": "Inspirador",
        "audience": "Profesionales independientes que estan construyendo su marca personal",
        "include_hashtags": false
      }
    }
  ]'::jsonb,
  $prompt$
GENERAL INSTRUCTIONS:
- You are an expert social media strategist and conversion copywriter.
- Your response must be EXCLUSIVELY in valid and clean Markdown format.
- Respond EXCLUSIVELY in the indicated language: **{{responseLanguage}}**.
- DO NOT include explanations about yourself or mention that you are an AI.
- DO NOT use HTML. Pure Markdown only.
- Adapt the writing style to the selected platform, objective, tone, and audience.

SPECIFIC TASK: Generate a ready-to-publish social media post.

USER PARAMETERS:
- Main topic or idea: {{topic}}
- Social platform: {{platform}}
- Objective: {{objective}}
- Tone: {{tone}}
- Target audience: {{audience}}
- Include hashtags: {{include_hashtags}}

REQUIRED STRUCTURE (MANDATORY TO FOLLOW EXACTLY):
1. A section named "Post" or "Publicacion" depending on the response language.
2. Write one complete post optimized for the selected platform.
3. Start with a strong hook in the first line.
4. Keep the copy clear, specific, and useful for the target audience.
5. Include a natural call to action aligned with the objective.
6. Add a section named "Caption Variants" or "Variantes de Caption" with 3 shorter alternative opening lines.
7. If "Include hashtags" is "true", add a section named "Hashtags" with 8 to 12 relevant hashtags. If it is "false", do not include hashtags.
8. Add a compact "Publishing Notes" or "Notas de Publicacion" section with 3 practical tips for posting this content on the selected platform.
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
