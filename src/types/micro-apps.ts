export type Language = "es" | "en";

export type FormFieldType = "textarea" | "text" | "select" | "toggle";

export type FormFieldOption = {
  label_es?: string;
  label_en?: string;
  value?: string;
};

export type FormFieldSchema = {
  id?: string;
  name?: string;
  type?: FormFieldType;
  label_es?: string;
  label_en?: string;
  placeholder_es?: string;
  placeholder_en?: string;
  options_es?: string[];
  options_en?: string[];
  options?: FormFieldOption[];
  required?: boolean;
  defaultValue?: string;
  rows?: number;
};

export type AutofillPreset = {
  id?: string;
  label_es?: string;
  label_en?: string;
  values?: Record<string, string | boolean | number | null>;
};

export type MicroApp = {
  id: string;
  slug: string;
  name_es: string;
  name_en: string;
  description_es: string | null;
  description_en: string | null;
  icon: string;
  form_schema: FormFieldSchema[];
  autofill_presets: AutofillPreset[];
  prompt_template: string;
  created_at: string;
};

export type ExecutionStatus = "pending" | "processing" | "completed" | "error";

export type AppExecutionResult = {
  markdown?: string;
};

export type AppExecution = {
  id: string;
  user_id: string;
  app_id: string;
  inputs: Record<string, string>;
  status: ExecutionStatus;
  result: AppExecutionResult | null;
  error_message: string | null;
  created_at: string;
  completed_at: string | null;
};

export type ExecutionWithApp = AppExecution & {
  micro_apps: {
    form_schema: FormFieldSchema[];
  } | null;
};
