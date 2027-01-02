import { z } from "zod";

export const uuidSchema = z.uuid();
export const localeSchema = z.enum(["my", "en"]);
export const positiveIntegerSchema = z.coerce.number().int().positive();

export const optionalTextSchema = () =>
  z
    .string()
    .trim()
    .transform((value) => value || null);

export function slugFromTitle(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");
}
