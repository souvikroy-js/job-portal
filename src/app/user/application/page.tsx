import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcnui/table";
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
    <section className="w-full">
      <Card className="border-border bg-card">
        <CardHeader className="border-b">
          <h2 className="text-lg font-semibold">My Applications</h2>
          <p className="text-muted-foreground text-sm">
            Track your job application status
          </p>
        </CardHeader>

        <CardContent className="p-0">
          {allApplication.length === 0 ?
            <div className="text-muted-foreground py-10 text-center">
              No applications yet 😕
            </div>
          : <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12 text-center">#</TableHead>
                    <TableHead className="text-center">Job Title</TableHead>
                    <TableHead className="text-center">Company</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {allApplication.map((applicationData, index) => (
                    <UserTotalApplication
                      key={applicationData.id}
                      application={applicationData}
                      index={index}
                    />
                  ))}
                </TableBody>
              </Table>
            </div>
          }
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
