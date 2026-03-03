"use client";

import { format } from "date-fns";
import { TableRow, TableCell } from "@/components/shadcnui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcnui/select";
import applicationStatusUpdate from "@/server/applicationStatusUpdate";
import { ApplicantionStatus, Prisma } from "../../generated/prisma/client";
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
  application: { id, appliedAt, resume, status, job, user },
  index,
}: TotalApplicantProp) => {
  const statusHandler = async (statusData: ApplicantionStatus) => {
    const { isSuccess, message } = await applicationStatusUpdate(
      statusData,
      id,
    );

    if (!isSuccess) {
      toast.error(message);
    } else {
      toast.success(message);
    }
  };

  return (
    <TableRow>
      <TableCell className="font-medium">{index + 1}</TableCell>

      <TableCell>{format(new Date(appliedAt), "dd-MM-yyyy")}</TableCell>

      <TableCell>{user.name}</TableCell>

      <TableCell>{job.title}</TableCell>

      <TableCell className="max-w-xs truncate">{resume}</TableCell>

      <TableCell>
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
      </TableCell>
    </TableRow>
  );
};

export default TotalApplicants;
