
import { z } from "zod";

export const staffSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(3, "Full name must contain at least 3 characters"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  departmentId: z
    .string()
    .min(1, "Please select a department")
    .regex(/^\d+$/, "Please select a valid department"),
});

export type StaffFormData = z.infer<typeof staffSchema>;
