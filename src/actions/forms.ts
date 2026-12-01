"use server";

import { contactSchema, newsletterSchema } from "@/lib/validation";

export type FormResult = { ok: true } | { ok: false; error: string };

/**
 * Server Actions for the forms. They re-validate with the same zod schemas the client uses.
 * TODO: connect to the real services (email provider / newsletter tool / MongoDB).
 */

export async function subscribeNewsletter(input: unknown): Promise<FormResult> {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid email address" };

  // TODO: save parsed.data.email to the newsletter provider.
  return { ok: true };
}

export async function submitContact(input: unknown): Promise<FormResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form fields" };

  // TODO: send parsed.data by email or store it.
  return { ok: true };
}
