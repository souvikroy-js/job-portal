import { Card, CardContent } from "@/components/shadcnui/card";
import UserJobList from "@/components/UserJobList";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Starter Fullstack",
  description: "Production grade Fullstack Next.js starter template",
};

const page = async () => {
  const allJob = await prisma.job.findMany({
    orderBy: {
      createdAt: "desc", // latest job first
    },
    include: { applications: true },
  });

  return (
    <section className="grid gap-4 py-2">
      {allJob.map((jobData) => (
        <UserJobList
          key={jobData.id}
          job={jobData}
        />
      ))}
    </section>
  );
};

export default page;
