import Link from "next/link";
import { Button } from "./shadcnui/button";
import { Card, CardContent } from "./shadcnui/card";
import { formatDistanceToNow } from "date-fns";

type UserJobListProps = {
  userJob: {
    title: string;
    id: string;
    company: string;
    location: string;
    salary: number;
    jobType: JobType;
    createdAt: Date;
    isActive: boolean;
  };
};

const UserJobCardById = ({
  userJob: {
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
            <span className="font-semibold">Company Name</span> : {company}{" "}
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
            disabled={!isActive}
            variant={"link"}
            className="cursor-pointer text-blue-500">
            <Link href={"#"}>Apply Now</Link>
          </Button>
        </CardContent>
      </Card>
    </>
  );
};

export default UserJobCardById;
