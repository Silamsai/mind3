function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name} (see backend/.env.example)`);
  return value;
}

export const config = {
  port: Number(process.env["PORT"] ?? 4000),
  // Comma-separated list of frontend origins allowed to call the API.
  corsOrigins: (process.env["CORS_ORIGINS"] ?? "http://localhost:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  supabaseUrl: required("SUPABASE_URL"),
  supabaseKey: required("SUPABASE_PUBLISHABLE_KEY"),
};
