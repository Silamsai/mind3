// Every setting is optional so one missing value never takes the whole API down:
// each feature checks what it needs and answers "not set up" on its own (see backend/.env.example).
function optional(name: string): string {
  const value = process.env[name]?.trim() ?? "";
  if (!value) console.warn(`[config] ${name} is not set`);
  return value;
}

export const config = {
  port: Number(process.env["PORT"] ?? 4000),
  // Comma-separated list of frontend origins allowed to call the API.
  corsOrigins: (process.env["CORS_ORIGINS"] ?? "http://localhost:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  supabaseUrl: optional("SUPABASE_URL"),
  supabaseKey: optional("SUPABASE_PUBLISHABLE_KEY"),
  // Chatbot "3" (Groq). Optional: without a key /api/chat answers 503 and the rest of the API still works.
  groqApiKey: process.env["GROQ_API_KEY"] ?? "",
  groqModel: process.env["GROQ_MODEL"] ?? "openai/gpt-oss-120b",
  // Admin portal (/admin). Without ADMIN_PASSWORD the admin API stays disabled.
  adminPassword: process.env["ADMIN_PASSWORD"] ?? "",
  adminSecret: process.env["ADMIN_SECRET"] ?? "",
  // Supabase service_role key: lets the admin portal read and manage submissions.
  supabaseServiceKey: process.env["SUPABASE_SERVICE_ROLE_KEY"] ?? "",
};
