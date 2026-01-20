"use server";

import prisma from "@/lib/database/dbClient";
import { ApplyJobFormType } from "@/lib/type";

const applyJob = async (
  { resumeUrl }: ApplyJobFormType,
  userId: string,
  jobId: string,
) => {
  try {
    await prisma.application.create({
      data: {
        resume: resumeUrl,
        jobId: jobId,
        userId: userId,
      },
    });

    return {
      isSuccess: true,
      message: "Job Applied Successfully 👍",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccess: false,
      message: "Job Applied Failed 😢",
    };
  }
};

export default applyJob;
