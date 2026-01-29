"use client";

import { CheckCircleIcon, ClockIcon, XCircleIcon } from "lucide-react";
import { ApplicantionStatus, Prisma } from "../../generated/prisma/client";

type TotalApplicationProp = {
  application: Prisma.ApplicationGetPayload<{
    include: { job: { select: { title: true; company: true } } };
  }>;
  index: number;
};

const UserTotalApplication = ({
  application: { status, job },
  index,
}: TotalApplicationProp) => {
  const StatusStyles = (status: ApplicantionStatus) => {
    switch (status) {
      case "APPLIED":
        return {
          text: "text-yellow-500",
          icon: (
            <ClockIcon
              style={{ animation: "spin 3s linear infinite" }}
              className="h-5 w-5 animate-spin text-yellow-500"
            />
          ),
        };

      case "UNDER_REVIEW":
        return {
          text: "text-blue-500",
          icon: (
            <ClockIcon
              style={{ animation: "spin 3s linear infinite" }}
              className="h-5 w-5 animate-spin text-blue-500"
            />
          ),
        };

      case "SHORTLISTED":
        return {
          text: "text-yellow-500",
          icon: (
            <CheckCircleIcon className="animate-caret-blink h-5 w-5 text-yellow-500" />
          ),
        };

      case "HIRED":
        return {
          text: "text-green-500",
          icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
        };

      case "REJECTED":
        return {
          text: "text-red-500 ",
          icon: (
            <XCircleIcon className="animate-caret-blink h-5 w-5 text-red-500" />
          ),
        };

      default:
        return {
          text: "",
          icon: null,
        };
    }
  };

  const { text, icon } = StatusStyles(status);
  return (
    <>
      <h2 className="">{index + 1}</h2>
      <h2 className="">{job.title} </h2>
      <h2 className="">{job.company} </h2>
      <h2 className={`flex items-center gap-2 ${text}`}>
        {status} {icon}
      </h2>
    </>
  );
};

export default UserTotalApplication;
