import UserJobList from "@/components/UserJobList";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Job list page | Job portal app",
  description: "Job list page of job portal app",
};

const page = async () => {
  const sessions = await auth.api.getSession({
    headers: await headers(),
  });

  const session = sessions?.session ?? null;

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
            session={session}
          />
        ))
      }
    </section>
  );
};

export default page;
