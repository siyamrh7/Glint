import { z } from "zod";

/**
 * Form schemas. Use the same schema on the client (react-hook-form + zodResolver)
 * and on the server (Server Action), so validation never drifts.
 */

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address"),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.email("Enter a valid email address"),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
});
export type ContactInput = z.infer<typeof contactSchema>;
