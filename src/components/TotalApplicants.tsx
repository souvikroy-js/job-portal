"use client";

import { ApplicantionStatus, Prisma } from "../../generated/prisma/client";
import { format } from "date-fns";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./shadcnui/select";
import applicationStatusUpdate from "@/server/applicationStatusUpdate";
import { toast } from "react-toastify";

type TotalApplicantProp = {
  application: Prisma.ApplicationGetPayload<{
    include: {
      job: { select: { title: true } };
      user: { select: { name: true } };
    };
  }>;
  index: number;
};

const TotalApplicants = ({
  application: { resume, status, job, user, appliedAt, id },
  index,
}: TotalApplicantProp) => {
  const statusHandler = async (statusData: ApplicantionStatus) => {
    const { isSuccess, message } = await applicationStatusUpdate(
      statusData,
      id,
    );

    if (!isSuccess) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success(message);
    }
  };

  return (
    <>
      <h2> {index + 1}</h2>
      <h2> {format(new Date(appliedAt), "dd-MM-yyyy")}</h2>
      <h2 className="col-span-2 grid">{user.name}</h2>
      <h2 className="col-span-2 grid"> {job.title}</h2>
      <h2 className="col-span-2 grid">{resume} </h2>

      <Select
        value={status}
        onValueChange={statusHandler}>
        <SelectTrigger className="w-35">
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="APPLIED">Applied</SelectItem>
          <SelectItem value="UNDER_REVIEW">Under Review</SelectItem>
          <SelectItem value="SHORTLISTED">Shortlisted</SelectItem>
          <SelectItem value="HIRED">Hired</SelectItem>
          <SelectItem value="REJECTED">Rejected</SelectItem>
        </SelectContent>
      </Select>
    </>
  );
};

export default TotalApplicants;
