"use server";

import prisma from "@/lib/database/dbClient";
import { ApplicantionStatus } from "../../generated/prisma/enums";
import { revalidatePath } from "next/cache";

const applicationStatusUpdate = async (
  statusData: ApplicantionStatus,
  id: string,
) => {
  try {
    await prisma.application.update({
      where: { id: id },
      data: { status: statusData },
    });

    revalidatePath("/admin", "layout");

    return {
      isSuccess: true,
      message: "Status Changed Successfully 👍",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccess: false,
      message: "Status Change Failed 😢",
    };
  }
};

export default applicationStatusUpdate;
