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
      <h2 className="">{index + 1}</h2>
      <h2 className="">{job.title} </h2>
      <h2 className="">{job.company} </h2>
      <h2 className="">{status} </h2>
    </>
  );
};

export default UserTotalApplication;
