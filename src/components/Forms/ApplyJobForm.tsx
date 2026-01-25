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
import { useRouter } from "next/navigation";

type ApplyJobProps = {
  userId: string;
  jobId: string;
};

const ApplyJobForm = ({ userId, jobId }: ApplyJobProps) => {
  const { push } = useRouter();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(applyJobFormSchema),
    defaultValues: {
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
      push("/user/application");
      reset();
    }
  };
  return (
    <form
      onSubmit={handleSubmit(applyJobHandler)}
      className="grid gap-6"
      noValidate>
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
