import { z } from "zod";

export const loginCredentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "invalid")
    .max(254, "invalid")
    .email("invalid")
    .transform((email) => email.toLowerCase()),
  password: z
    .string()
    .min(12, "invalid")
    .max(1024, "invalid"),
});

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>;
