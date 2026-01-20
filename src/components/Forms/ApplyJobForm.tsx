"use client";

import { ApplyJobFormType } from "@/lib/type";
import { applyJobFormSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, Upload } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "../shadcnui/button";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";
import applyJob from "@/server/applyJob";
import { toast } from "react-toastify";

type ApplyJobProps = {
  userId: string;
  jobId: string;
};

const ApplyJobForm = ({ userId, jobId }: ApplyJobProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(applyJobFormSchema),
    defaultValues: {
      // name: "",
      // email: "",
      resumeUrl: "",
    },
    mode: "all",
  });

  const applyJobHandler = async (applyJobData: ApplyJobFormType) => {
    const { isSuccess, message } = await applyJob(applyJobData, userId, jobId);

    if (!isSuccess) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success(message);
      reset();
    }
  };
  return (
    <form
      onSubmit={handleSubmit(applyJobHandler)}
      className="grid gap-6"
      noValidate>
      {/* Title field */}
      {/* <Controller
        name="name"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Name <span className="font-bold text-red-500">*</span>
            </FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              type="text"
              placeholder="Enter applied name"
              autoComplete="name"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      /> */}

      {/* Company field */}
      {/* <Controller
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
              placeholder="Enter applied email"
              autoComplete="email"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      /> */}

      <Controller
        name="resumeUrl"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>
              Resume Url <span className="font-bold text-red-500">*</span>
            </FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              type="url"
              placeholder="Enter resume url"
              autoComplete="url"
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
            <Loader2Icon className="animate-spin" /> Uploading...
          </>
        : <>
            <Upload /> Upload
          </>
        }
      </Button>
    </form>
  );
};

export default ApplyJobForm;
