"use client";

import userSignIn from "@/hooks/userSignIn";
import { LoginFormType } from "@/lib/type";
import { loginFormSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, Loader2Icon, LockIcon } from "lucide-react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Role } from "../../../generated/prisma/enums";
import { Button } from "../shadcnui/button";
import { Checkbox } from "../shadcnui/checkbox";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";

type LoginFormProps = {
  role: Role;
};

const LoginForm = ({ role }: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const { push } = useRouter();

  const searchParams = useSearchParams();

  const callbackURL = searchParams.get("callbackURL") || "/user";

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(loginFormSchema),

    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    mode: "all",
  });

  const loginHandler = async (loginData: LoginFormType) => {
    const { isSuccess, message } = await userSignIn(loginData);

    if (!isSuccess) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success(message);
      reset();
    }

    if (callbackURL) {
      push(callbackURL);
      return;
    }

    if (role === "ADMIN") {
      redirect("/admin");
    }

    if (role === "USER") {
      redirect("/user");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(loginHandler)}
      className="grid gap-6"
      noValidate>
      {/* Email field */}
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Email <span className="font-bold text-red-500">*</span>
            </FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* Password field */}
      <Controller
        name="password"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Password <span className="font-bold text-red-500">*</span>
            </FieldLabel>
            <div className="relative">
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              {/* Show / Hide Toggle */}

              <button
                type="button"
                // variant="ghost"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-2 h-6 w-6 -translate-y-1/2 cursor-pointer">
                {showPassword ?
                  <EyeIcon className="h-5 w-5" />
                : <EyeOffIcon className="h-5 w-5" />}
              </button>
            </div>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* Checkbox field */}
      <Controller
        name="rememberMe"
        control={control}
        render={({ field, fieldState }) => (
          <Field
            data-invalid={fieldState.invalid}
            orientation={"horizontal"}>
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
              className="cursor-pointer"
            />
            <FieldLabel htmlFor={field.name}>Keep me signed in</FieldLabel>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        className="w-full cursor-pointer"
        type="submit"
        disabled={isSubmitting}>
        {isSubmitting ?
          <>
            <Loader2Icon className="animate-spin" /> Logging...
          </>
        : <>
            <LockIcon /> Login
          </>
        }
      </Button>
    </form>
  );
};

export default LoginForm;
