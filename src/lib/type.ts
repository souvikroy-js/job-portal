import { ReactNode } from "react";
import z from "zod";
import {
  adminProfileSchema,
  applyJobFormSchema,
  createJobFormSchema,
  loginFormSchema,
  registerFormSchema,
} from "./zodSchema";

// Page Layout Props type
export type PageLayoutProps = Readonly<{
  children: ReactNode;
}>;

// Login form data type
export type LoginFormType = z.infer<typeof loginFormSchema>;

// Register form data type
export type RegisterFormType = z.infer<typeof registerFormSchema>;

// Admin Name type
export type AdminProfileType = z.infer<typeof adminProfileSchema>;

// Create job form type
export type CreateJobFormType = z.infer<typeof createJobFormSchema>;

// Apply job type
export type ApplyJobFormType = z.infer<typeof applyJobFormSchema>;
