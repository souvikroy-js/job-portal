import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import UserTotalApplication from "@/components/UserTotalApplication";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return <>Not authenticated</>;
  }

  const { user } = session;

  const allApplication = await prisma.application.findMany({
    where: { userId: user.id },
    orderBy: { appliedAt: "desc" },
    include: {
      job: { select: { title: true, company: true } },
    },
  });

  return (
    // <section>
    //   <Card className="">
    //     <CardHeader className="grid grid-cols-4 place-items-center border-b font-semibold">
    //       <h1 className="">SL No</h1>
    //       <h1 className="">Job Title</h1>
    //       <h1 className="">Company</h1>
    //       <h1 className="">Status</h1>
    //     </CardHeader>

    //     <CardContent className="grid grid-cols-4 place-items-center gap-2">
    //       {allApplication.length === 0 ?
    //         <div className="col-span-4 text-center text-gray-500">
    //           No applicant here 😕
    //         </div>
    //       : allApplication.map((applicationData, index: number) => (
    //           <UserTotalApplication
    //             key={applicationData.id}
    //             application={applicationData}
    //             index={index}
    //           />
    //         ))
    //       }
    //     </CardContent>
    //   </Card>
    // </section>

    <section className="w-full overflow-x-hidden">
      {/* Scroll wrapper — entire card will scroll on mobile */}
      <div className="overflow-x-auto">
        <Card className="min-w-150 sm:min-w-full">
          <CardHeader>
            {/* MOBILE HEADER */}
            <div className="grid grid-cols-4 place-items-center gap-6 border-b px-4 py-2 font-semibold sm:hidden">
              <h1>SL No</h1>
              <h1>Job Title</h1>
              <h1>Company</h1>
              <h1>Status</h1>
            </div>

            {/* DESKTOP HEADER */}
            <div className="hidden grid-cols-4 place-items-center border-b font-semibold sm:grid">
              <h1>SL No</h1>
              <h1>Job Title</h1>
              <h1>Company</h1>
              <h1>Status</h1>
            </div>
          </CardHeader>

          <CardContent className="p-0 sm:p-6">
            {allApplication.length === 0 ?
              <div className="py-6 text-center text-gray-500">
                No applicant here 😕
              </div>
            : allApplication.map((applicationData, index) => (
                <UserTotalApplication
                  key={applicationData.id}
                  application={applicationData}
                  index={index}
                />
              ))
            }
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default page;
