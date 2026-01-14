"use client";

import Link from "next/link";
import { Button } from "./shadcnui/button";
import { formatDistanceToNow } from "date-fns";
import { Card, CardContent } from "./shadcnui/card";

type UserJobListProps = {
  job: {
    title: string;
    id: string;
    company: string;
    location: string;
    salary: number;
    createdAt: Date;
  };
};

const UserJobList = ({
  job: { id, title, company, location, createdAt },
}: UserJobListProps) => {
  console.log();

  return (
    <Card className="w-sm">
      <CardContent>
        <div className="flex justify-end text-sm text-neutral-400">
          {formatDistanceToNow(new Date(createdAt), {
            addSuffix: true,
            includeSeconds: true,
          })}
        </div>

        <div className="font-semibold">{title}</div>
        <div className="flex gap-3">
          <div className="">{company} </div>|<div className="">{location}</div>
        </div>

        <Button
          asChild
          variant={"link"}
          className="cursor-pointer text-blue-500">
          <Link href={`/job/${id}`}>Details</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default UserJobList;
