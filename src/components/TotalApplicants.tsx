"use client";

import { Prisma } from "../../generated/prisma/client";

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
  application: { resume, status, job, user },
  index,
}: TotalApplicantProp) => {
  return (
    <>
      <div> {index + 1}</div>
      <div>{user.name}</div>
      <div> {job.title}</div>
      <div>{resume} </div>
      <div> {status}</div>
    </>
  );
};

export default TotalApplicants;
