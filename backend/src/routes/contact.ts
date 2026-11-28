import { Router } from "express";
import { z } from "zod";

import { supabase } from "../lib/supabase";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.string().trim().max(60).optional(),
  message: z.string().trim().min(1, "Please tell us about your project").max(2000),
});

export const contactRouter = Router();

// POST /api/contact — save a contact form submission.
contactRouter.post("/", async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Please check your details and try again.";
    res.status(400).json({ ok: false, error });
    return;
  }

  if (!supabase) {
    console.error("contact: SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY are not set");
    res.status(503).json({ ok: false, error: "Could not send your message. Please try again." });
    return;
  }

  const data = parsed.data;
  const { error } = await supabase.from("contact_submissions").insert({
    name: data.name,
    email: data.email,
    service: data.service || null,
    message: data.message,
  });

  if (error) {
    console.error("contact insert failed", error);
    res.status(500).json({ ok: false, error: "Could not send your message. Please try again." });
    return;
  }

  res.json({ ok: true });
});
