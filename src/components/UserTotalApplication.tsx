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
      {/* <h2 className="">{index + 1}</h2>
      <h2 className="">{job.title} </h2>
      <h2 className="">{job.company} </h2>
      <h2 className={`flex items-center gap-2 ${text}`}>
        {status} {icon}
      </h2> */}

      <div className="w-full border-b sm:border-0">
        {/* MOBILE ROW */}
        <div className="grid grid-cols-4 place-items-center gap-6 px-4 py-3 sm:hidden">
          {/* flex min-w-max gap-6 px-4 py-3 sm:hidden */}
          <span className="font-medium">{index + 1}</span>
          <span className="whitespace-nowrap">{job.title}</span>
          <span className="whitespace-nowrap">{job.company}</span>
          <span
            className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm ${text}`}>
            {status} {icon}
          </span>
        </div>

        {/* DESKTOP ROW */}
        <div className="hidden grid-cols-4 place-items-center gap-2 py-2 sm:grid">
          <span>{index + 1}</span>
          <span>{job.title}</span>
          <span>{job.company}</span>
          <span className={`flex items-center gap-2 ${text}`}>
            {status} {icon}
          </span>
        </div>
      </div>
    </>
  );
};

export default UserTotalApplication;
