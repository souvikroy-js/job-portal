"use client";

import { adminProfileSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, PencilLineIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "../shadcnui/button";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";
import { AdminProfileType } from "@/lib/type";

export type AdminProfileFormProps = {
  Username: string;
};

const AdminProfileForm = ({ Username }: AdminProfileFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminProfileSchema),
    defaultValues: {
      name: Username,
    },
  });

  const nameHandeler = (adminData: AdminProfileType) => {
    console.log(adminData);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(nameHandeler)}
        className="grid gap-6"
        noValidate>
        {/* Name field */}
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Name</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your name"
                autoComplete="name"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button
          className="w-full cursor-pointer"
          type="submit"
          disabled={!isDirty}>
          {isSubmitting ?
            <>
              <Loader2Icon className="animate-spin" />
              Updating...
            </>
          : <>
              <PencilLineIcon />
              Update
            </>
          }
        </Button>
      </form>
    </>
  );
};

export default AdminProfileForm;
