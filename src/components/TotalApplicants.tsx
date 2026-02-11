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
      {/* <h2> {index + 1}</h2>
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
      </Select> */}

      <div className="w-full border-b sm:border-0">
        {/* MOBILE ROW */}
        <div className="grid grid-cols-9 place-items-center gap-4 px-4 py-3 sm:hidden">
          <span>{index + 1}</span>
          <span>{format(new Date(appliedAt), "dd-MM-yyyy")}</span>

          <span className="col-span-2 whitespace-nowrap">{user.name}</span>

          <span className="col-span-2 whitespace-nowrap">{job.title}</span>

          <span className="col-span-2 max-w-30 truncate">{resume}</span>

          <Select
            value={status}
            onValueChange={statusHandler}>
            <SelectTrigger className="w-28">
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
        </div>

        {/* DESKTOP ROW */}
        <div className="hidden grid-cols-9 place-items-center gap-2 py-3 sm:grid">
          <span>{index + 1}</span>
          <span>{format(new Date(appliedAt), "dd-MM-yyyy")}</span>
          <span className="col-span-2">{user.name}</span>
          <span className="col-span-2">{job.title}</span>
          <span className="col-span-2 truncate">{resume}</span>

          <Select
            value={status}
            onValueChange={statusHandler}>
            <SelectTrigger className="w-32">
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
        </div>
      </div>
    </>
  );
};

export default TotalApplicants;
