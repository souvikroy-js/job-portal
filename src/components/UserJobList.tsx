"use client";

import { Button } from "./shadcnui/button";

const UserJobList = () => {
  return (
    <>
      <div className="flex flex-col">
        <div className="flex justify-end text-neutral-400">Time</div>
        <div className="">title</div>
        <div className="flex gap-3">
          <div className="">company </div>|<div className="">location</div>
        </div>
        <Button
          variant={"link"}
          className="cursor-pointer">
          Details
        </Button>
      </div>
    </>
  );
};

export default UserJobList;
