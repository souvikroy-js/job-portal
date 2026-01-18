import UserJobCardById from "@/components/UserJobCardById";
import prisma from "@/lib/database/dbClient";

type JobIdPageProps = {
  params: Promise<{ jobId: string }>;
};

const page = async ({ params }: JobIdPageProps) => {
  const { jobId } = await params;

  const userJob = await prisma.job.findMany({
    where: { id: jobId },
    include: {
      applications: {
        select: { id: true }, // only fetch the application IDs
      },
    },
  });

  return (
    <>
      <section className="py-2">
        {userJob.map((userJobData) => (
          <UserJobCardById
            key={userJobData.id}
            userJob={userJobData}
          />
        ))}
      </section>
    </>
  );
};

export default page;
