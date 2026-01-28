import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import TotalApplicants from "@/components/TotalApplicants";
import prisma from "@/lib/database/dbClient";

const page = async () => {
  const allApplication = await prisma.application.findMany({
    orderBy: { appliedAt: "desc" },
    include: {
      job: { select: { title: true } },
      user: { select: { name: true } },
    },
  });

  return (
    <section>
      <Card>
        <CardHeader className="grid grid-cols-9 place-items-center border-b font-semibold">
          <h1>SL No</h1>
          <h1>Applied Date</h1>
          <h1 className="col-span-2 grid">Applicant Name </h1>
          <h1 className="col-span-2 grid">Job Title </h1>
          <h1 className="col-span-2 grid">Resume URL</h1>
          <h1>Status</h1>
        </CardHeader>

        <CardContent className="grid grid-cols-9 place-items-center gap-2">
          {allApplication.length === 0 ?
            <div className="col-span-9 text-center text-gray-500">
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
