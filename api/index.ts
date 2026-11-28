// Vercel serverless function: serves the backend (../backend) under /api/*.
// vercel.json rewrites every /api/... request here; Express routes on the original path.
export { default } from "../backend/src/index";
