import z from "zod";

// login form  schema
export const loginFormSchema = z.object({
  email: z.email({ error: "Invalid email address" }),

  password: z
    .string()
    .min(8, { error: "Password must be minimum 8 characters long" }),

  rememberMe: z.boolean(),
});

// Register form data schema
export const registerFormSchema = z
  .object({
    name: z
      .string()
      .min(2, { error: "Name must be minimum 2 characters long" }),

    email: z.email({ error: "Invalid email address" }),

    password: z
      .string()
      .min(8, { error: "Password must be minimum 8 characters long" }),

    confirmPassword: z.string().min(1, { error: "Password didn't match" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Password didn't match",
    path: ["confirmPassword"],
  });

// Admin profile form data schema
export const adminProfileSchema = z.object({
  name: z.string().min(2, { error: "Name must be minimum 2 characters long" }),
});
