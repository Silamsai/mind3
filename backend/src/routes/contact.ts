import { Router } from "express";
import { z } from "zod";

import { supabase } from "../lib/supabase";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.string().trim().max(60).optional(),
  message: z.string().trim().min(1, "Please tell us about your project").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
type SaveResult = { ok: true } | { ok: false; error: string };

/** Validates and stores one enquiry (used by the contact form and by chatbot "3"). */
export async function saveContact(input: unknown): Promise<SaveResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check your details and try again." };
  }
  if (!supabase) {
    console.error("contact: SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY are not set");
    return { ok: false, error: "Could not send your message. Please try again." };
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
    return { ok: false, error: "Could not send your message. Please try again." };
  }
  return { ok: true };
}

export const contactRouter = Router();

// POST /api/contact — save a contact form submission.
contactRouter.post("/", async (req, res) => {
  const result = await saveContact(req.body);
  if (!result.ok) {
    const isValidation = !result.error.startsWith("Could not send");
    res.status(isValidation ? 400 : 500).json(result);
    return;
  }
  res.json({ ok: true });
});
