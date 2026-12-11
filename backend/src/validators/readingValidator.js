import { z } from "zod";

export const addReadingSchema = z.object({
  glucose_value: z.coerce
    .number()
    .int("Glucose value must be a whole number")
    .min(40, "Glucose value must be at least 40 mg/dL")
    .max(600, "Glucose value cannot exceed 600 mg/dL"),

  time_slot: z.enum([
    "morning",
    "after_breakfast",
    "after_lunch",
    "after_dinner",
  ], {
    error: "Please select a valid time slot",
  }),

  notes: z.string()
    .trim()
    .max(500, "Notes cannot exceed 500 characters")
    .optional()
    .default(""),
});
