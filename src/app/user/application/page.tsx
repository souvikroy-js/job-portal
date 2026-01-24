import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import UserTotalApplication from "@/components/UserTotalApplication";
import prisma from "@/lib/database/dbClient";

const page = async () => {
  const allApplication = await prisma.application.findMany({
    orderBy: { appliedAt: "desc" },
    include: { job: { select: { title: true, company: true } } },
  });

  return (
    <section>
      <Card>
        <CardHeader className="grid grid-cols-4 place-items-center border-b font-semibold">
          <div className="">SL No</div>
          <div className="">Job Title</div>
          <div className="">Company</div>
          <div className="">Status</div>
        </CardHeader>

        <CardContent className="grid grid-cols-4 place-items-center gap-2">
          {allApplication.length === 0 ?
            <div className="col-span-4 text-center text-gray-500">
              No applicant here 😕
            </div>
          : allApplication.map((applicationData, index: number) => (
              <UserTotalApplication
                key={applicationData.id}
                application={applicationData}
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
