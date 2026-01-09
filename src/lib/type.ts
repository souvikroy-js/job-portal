import { ReactNode } from "react";
import z from "zod";
import { loginFormSchema, registerFormSchema } from "./zodSchema";

// Page Layout Props type
export type PageLayoutProps = Readonly<{
  children: ReactNode;
}>;

// Login form data type
export type LoginFormType = z.infer<typeof loginFormSchema>;

// Register form data type
export type RegisterFormType = z.infer<typeof registerFormSchema>;
