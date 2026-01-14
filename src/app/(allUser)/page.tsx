import { Card, CardContent } from "@/components/shadcnui/card";
import UserJobList from "@/components/UserJobList";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Starter Fullstack",
  description: "Production grade Fullstack Next.js starter template",
};

const page = async () => {
  const allJob = await prisma.job.findMany();

  return (
    <section className="py-2">
      <Card className="w-sm">
        <CardContent>
          {allJob.map((jobData) => (
            <UserJobList key={jobData.id} />
          ))}
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
