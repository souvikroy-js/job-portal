import UserJobList from "@/components/UserJobList";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job list page | Job portal app",
  description: "Job list page of job portal app",
};

const page = async () => {
  const allJob = await prisma.job.findMany({
    orderBy: {
      createdAt: "desc", // latest job first
    },
  });

  return (
    <section className="grid gap-4 py-2">
      {allJob.length === 0 ?
        <p className="py-10 text-center text-gray-500">No jobs here 😕</p>
      : allJob.map((jobData) => (
          <UserJobList
            key={jobData.id}
            job={jobData}
          />
        ))
      }
    </section>
  );
};

export default page;
