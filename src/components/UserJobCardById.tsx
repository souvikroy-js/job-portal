"use client";

import { formatDistanceToNow } from "date-fns";
import { useRouter } from "next/navigation";
import { JobType } from "../../generated/prisma/client";
import { Button } from "./shadcnui/button";
import { Card, CardContent } from "./shadcnui/card";

type UserJobListProps = {
  session: {
    id: string;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null;
    userAgent?: string | null;
  } | null;

  jobDetails: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    company: string;
    location: string;
    salary: number;
    jobType: JobType;
    isActive: boolean;
  };
};

const UserJobCardById = ({
  session,
  jobDetails: {
    id,
    title,
    company,
    location,
    salary,
    jobType,
    isActive,
    createdAt,
  },
}: UserJobListProps) => {
  const { push } = useRouter();

  const handleApply = () => {
    if (session) {
      push(`/user/apply/${id}`);
    }

    if (!session) {
      push(`/auth/login?callbackURL=/user/apply/${id}`);
    }
  };

  return (
    <>
      <Card className="w-sm">
        <CardContent>
          <div className="flex justify-end text-sm text-neutral-400">
            {formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
              includeSeconds: true,
            })}
          </div>

          <div className="">
            <span className="font-semibold">Title</span> : {title}
          </div>

          <div className="">
            <span className="font-semibold">Company Name</span> : {company}
          </div>

          <div className="">
            <span className="font-semibold">Location</span> : {location}
          </div>

          <div className="">
            <span className="font-semibold">Salary</span> : {salary}
          </div>

          <div className="">
            <span className="font-semibold">JobType</span> : {jobType}
          </div>

          <Button
            onClick={handleApply}
            disabled={!isActive}
            variant={"link"}
            className="cursor-pointer text-blue-500">
            Apply Now
          </Button>
        </CardContent>
      </Card>
    </>
  );
};

export default UserJobCardById;
