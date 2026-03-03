import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcnui/table";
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
    <section className="w-full overflow-x-auto">
      <Card className="border-border bg-card">
        <CardHeader>
          <h2 className="text-lg font-semibold">All Applicants</h2>
        </CardHeader>

        <CardContent>
          {allApplication.length === 0 ?
            <div className="text-muted-foreground py-6 text-center">
              No applicants here 😕
            </div>
          : <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12.5">#</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Job</TableHead>
                  <TableHead>Resume</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {allApplication.map((applicantData, index) => (
                  <TotalApplicants
                    key={applicantData.id}
                    application={applicantData}
                    index={index}
                  />
                ))}
              </TableBody>
            </Table>
          }
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
