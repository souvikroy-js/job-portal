import UserJobCardById from "@/components/UserJobCardById";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";

type JobIdPageProps = {
  params: Promise<{ jobId: string }>;
};

const page = async ({ params }: JobIdPageProps) => {
  const { jobId } = await params;

  const sessions = await auth.api.getSession({
    headers: await headers(),
  });

  const session = sessions?.session ?? null;
  // if (!session) {
  //   return;
  // }

  const userJob = await prisma.job.findMany({
    where: { id: jobId },
  });

  return (
    <section className="py-2">
      {userJob.map((userJobData) => (
        <UserJobCardById
          key={userJobData.id}
          jobDetails={userJobData}
          session={session}
        />
      ))}
    </section>
  );
};

export default page;
