import cors from "cors";
import express from "express";

import { config } from "./config.js";
import { contactRouter } from "./routes/contact.js";

const app = express();

app.use(cors({ origin: config.corsOrigins }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/contact", contactRouter);

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "Not found" });
});

app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});
