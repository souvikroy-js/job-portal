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

// Create job form schema
export const createJobFormSchema = z.object({
  title: z
    .string()
    .min(5, { error: "Title must be minimum 5 characters long" }),

  company: z
    .string()
    .min(3, { error: "Company name must be minimum 3 characters long" }),

  location: z
    .string()
    .min(3, { error: "Location must be minimum 3 characters long" }),

  salary: z.coerce.number<number>().gte(5000, { message: "Price is too low" }),
});

// Apply job form schema
export const applyJobFormSchema = z.object({
  // name: z.string().min(2, { error: "Name must be minimum 2 characters long" }),
  // email: z.email({ error: "Invalid email address" }),
  resumeUrl: z.url().min(1, { error: "Resume url required" }),
});
