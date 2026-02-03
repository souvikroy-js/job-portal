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
  return (
    <Card className="w-auto sm:w-sm">
      <CardContent>
        <div className="flex justify-end text-sm text-neutral-400">
          {formatDistanceToNow(new Date(createdAt), {
            addSuffix: true,
            includeSeconds: true,
          })}
        </div>

        <h1 className="font-semibold">{title}</h1>
        <h1 className="flex gap-3">
          <p>{company} </p>|<p>{location}</p>
        </h1>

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
