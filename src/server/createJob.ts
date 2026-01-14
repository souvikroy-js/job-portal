"use server";

import prisma from "@/lib/database/dbClient";
import { CreateJobFormType } from "@/lib/type";

const createJob = async ({
  title,
  company,
  location,
  salary,
}: CreateJobFormType) => {
  try {
    await prisma.job.create({
      data: {
        title,
        company,
        location,
        salary,
      },
    });

    return {
      isSuccess: true,
      message: "Job created Successfully 👍",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccess: false,
      message: "Job create Failed 😢",
    };
  }
};

export default createJob;
