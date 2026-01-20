"use client";

import { Prisma } from "../../generated/prisma/client";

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
  return (
    <>
      <div className="">{index + 1}</div>
      <div className="">{job.title} </div>
      <div className="">{job.company} </div>
      <div className="">{status} </div>
    </>
  );
};

export default UserTotalApplication;
