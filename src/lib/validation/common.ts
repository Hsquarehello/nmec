import { z } from "zod";

export const uuidSchema = z.uuid();
export const localeSchema = z.enum(["my", "en"]);
export const positiveIntegerSchema = z.coerce.number().int().positive();

export const optionalTextSchema = () =>
  z
    .string()
    .trim()
    .transform((value) => value || null);
