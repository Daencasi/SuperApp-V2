export type Language = "es" | "en";

export type FormFieldType = "textarea" | "text" | "select" | "toggle";

export type FormFieldOption = {
  label_es?: string | null;
  label_en?: string | null;
  value?: string | null;
};

export type FormFieldSchema = {
  id?: string | null;
  name?: string | null;
  type?: FormFieldType | null;
  label_es?: string | null;
  label_en?: string | null;
  placeholder_es?: string | null;
  placeholder_en?: string | null;
  options_es?: string[] | null;
  options_en?: string[] | null;
  options?: FormFieldOption[] | null;
  required?: boolean;
  defaultValue?: string | null;
  rows?: number | null;
};

export type AutofillPreset = {
  id?: string | null;
  label_es?: string | null;
  label_en?: string | null;
  values?: Record<string, string | boolean | number | null> | null;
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
