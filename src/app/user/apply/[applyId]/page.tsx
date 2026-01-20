import ApplyJobForm from "@/components/Forms/ApplyJobForm";
import { Card, CardContent } from "@/components/shadcnui/card";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";

type ApplyJobIdProps = {
  params: Promise<{ applyId: string }>;
};

const page = async ({ params }: ApplyJobIdProps) => {
  const { applyId } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return;
  }

  const {
    user: { id },
  } = session;

  const job = await prisma.job.findUniqueOrThrow({
    where: {
      id: applyId,
    },
    select: { id: true },
  });

  return (
    <section className="grid h-[87dvh] place-items-center">
      <Card className="w-lg">
        <CardContent>
          {/* {applyJob.map((applyJobData) => (
            <ApplyJobForm key={applyJobData.id} />
          ))} */}

          <ApplyJobForm
            userId={id}
            jobId={job.id}
          />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
