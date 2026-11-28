import cors from "cors";
import express from "express";

import { config } from "./config";
import { adminRouter } from "./routes/admin";
import { chatRouter } from "./routes/chat";
import { contactRouter } from "./routes/contact";

const app = express();

app.use(cors({ origin: config.corsOrigins }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/contact", contactRouter);
app.use("/api/chat", chatRouter);
app.use("/api/admin", adminRouter);

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "Not found" });
});

// On Vercel the exported app runs as a serverless function; locally we start a server.
if (!process.env["VERCEL"]) {
  app.listen(config.port, () => {
    console.log(`API listening on http://localhost:${config.port}`);
  });
}

export default app;
