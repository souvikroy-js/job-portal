import ApplyJobForm from "@/components/Forms/ApplyJobForm";
import { Card, CardContent } from "@/components/shadcnui/card";
import prisma from "@/lib/database/dbClient";

type ApplyJobIdProps = {
  params: Promise<{ applyId: string }>;
};

const page = async ({ params }: ApplyJobIdProps) => {
  const { applyId } = await params;

  const applyJob = await prisma.application.findMany({
    where: {
      id: applyId,
    },
  });

  return (
    <section className="grid place-items-center">
      <Card className="w-lg">
        <CardContent>
          {applyJob.map((applyJobData) => (
            <ApplyJobForm key={applyJobData.id} />
          ))}
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
