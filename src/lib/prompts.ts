export type PromptInputs = Record<string, string | number | boolean | null | undefined>;

export function buildPrompt(template: string, inputs: PromptInputs) {
  return template.replace(/\{\{\s*([a-zA-Z0-9_-]+)\s*\}\}/g, (_match, key: string) => {
    const value = inputs[key];

    if (value === null || value === undefined) {
      return "";
    }

    return String(value);
  });
}
