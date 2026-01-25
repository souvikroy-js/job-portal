import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import TotalApplicants from "@/components/TotalApplicants";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return;
  }

  const { user } = session;

  const allApplication = await prisma.application.findMany({
    orderBy: { appliedAt: "desc" },
    include: {
      job: { select: { title: true } },
      user: { select: { name: true } },
    },
  });

  return (
    <section className="">
      <Card>
        <CardHeader className="grid grid-cols-5 place-items-center border-b font-semibold">
          <div className="">SL No</div>
          <div className="">Applicant Name </div>
          <div className="">Job Title </div>
          <div className="">Resume URL</div>
          <div className="">Status</div>
        </CardHeader>
        <CardContent className="grid grid-cols-5 place-items-center gap-2">
          {allApplication.length === 0 ?
            <div className="col-span-4 text-center text-gray-500">
              No applicant here 😕
            </div>
          : allApplication.map((applicantData, index: number) => (
              <TotalApplicants
                key={applicantData.id}
                application={applicantData}
                index={index}
              />
            ))
          }
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
