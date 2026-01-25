"use client";

import { CreateJobFormType } from "@/lib/type";
import { createJobFormSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";
import { Button } from "../shadcnui/button";
import { Loader2Icon, PencilIcon } from "lucide-react";
import createJob from "@/server/createJob";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const CreateJobForm = () => {
  const { push } = useRouter();

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(createJobFormSchema),
    defaultValues: {
      title: "",
      company: "",
      location: "",
      salary: 0,
    },
    mode: "all",
  });

  const createJobHandler = async (jobData: CreateJobFormType) => {
    const { isSuccess, message } = await createJob(jobData);

    if (!isSuccess) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success(message);
      push("/");
      reset();
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(createJobHandler)}
        className="grid gap-6"
        noValidate>
        {/* Title field */}
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Title <span className="font-bold text-red-500">*</span>
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                type="text"
                placeholder="Enter job title"
                autoComplete="title"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Company field */}
        <Controller
          name="company"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Company <span className="font-bold text-red-500">*</span>
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                type="text"
                placeholder="Enter company name"
                autoComplete="company"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Location field */}
        <Controller
          name="location"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Location <span className="font-bold text-red-500">*</span>
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                type="text"
                placeholder="Enter job location"
                autoComplete="location"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Salary field */}
        <Controller
          name="salary"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Salary <span className="font-bold text-red-500">*</span>
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                type="number"
                placeholder="Enter salary"
                autoComplete="number"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button
          className="w-full cursor-pointer"
          type="submit"
          disabled={isSubmitting || !isValid}>
          {isSubmitting ?
            <>
              <Loader2Icon className="animate-spin" /> Creating...
            </>
          : <>
              <PencilIcon /> Create
            </>
          }
        </Button>
      </form>
    </>
  );
};

export default CreateJobForm;
