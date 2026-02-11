import { MailIcon, User } from "lucide-react";
import { Card, CardContent } from "../shadcnui/card";

type AdminProfileProps = {
  admin: { name: string; email: string };
  totalJob: number;
  totalApplicant: number;
  appliedApplicant: number;
  underReviewApplicant: number;
  shortlistedApplicant: number;
  hiredApplicant: number;
  rejectedApplicant: number;
};

const AdminProfile = ({
  admin,
  totalJob,
  totalApplicant,
  appliedApplicant,
  underReviewApplicant,
  shortlistedApplicant,
  hiredApplicant,
  rejectedApplicant,
}: AdminProfileProps) => {
  const userName = admin.name;
  const nameArray = userName.split(" ");
  const charactersArray = nameArray.map((n) => {
    return n.charAt(0);
  });

  return (
    <>
      <div className="flex flex-col gap-4 py-4">
        <div className="flex aspect-square h-50 w-50 items-center justify-center rounded-full bg-neutral-100 ring-2 ring-cyan-500 dark:bg-neutral-800/50">
          <span className="text-5xl font-semibold">
            {charactersArray.join("")}
          </span>
        </div>

        <div className="flex flex-col gap-2 border-b">
          <div className="flex items-center gap-2 text-2xl">
            <User /> <span>{admin.name}</span>
          </div>
          <div className="flex items-center gap-2 py-2 text-xl">
            <MailIcon /> <span>{admin.email}</span>
          </div>
        </div>

        {/* mobile */}
        <div className="overflow-x-auto">
          <Card className="min-w-150 sm:hidden sm:min-w-full">
            <CardContent className="grid grid-cols-6 place-items-center gap-8 text-center text-sm">
              <div className="grid border-r p-2">
                <h1 className="whitespace-nowrap">
                  Total Jobs : <span>{totalJob}</span>
                </h1>
                <h1 className="whitespace-nowrap">
                  Total Applicants : <span> {totalApplicant}</span>
                </h1>
              </div>

              <h1 className="flex flex-col text-gray-500">
                APPLIED <span>{appliedApplicant}</span>
              </h1>
              <h1 className="flex flex-col text-blue-500">
                UNDER_REVIEW <span>{underReviewApplicant}</span>
              </h1>
              <h1 className="flex flex-col text-yellow-500">
                SHORTLISTED <span>{shortlistedApplicant}</span>
              </h1>
              <h1 className="flex flex-col text-green-500">
                HIRED <span>{hiredApplicant}</span>
              </h1>
              <h1 className="flex flex-col text-red-500">
                REJECTED <span>{rejectedApplicant}</span>
              </h1>
            </CardContent>
          </Card>
        </div>

        {/* desktop */}
        <Card className="hidden sm:flex">
          <CardContent className="grid grid-cols-6 place-items-center text-center">
            <div className="grid border-r p-2">
              <h1 className="">
                Total Jobs : <span>{totalJob}</span>
              </h1>
              <h1 className="">
                Total Applicants : <span> {totalApplicant}</span>
              </h1>
            </div>

            <h1 className="flex flex-col text-gray-500">
              APPLIED <span>{appliedApplicant}</span>
            </h1>
            <h1 className="flex flex-col text-blue-500">
              UNDER_REVIEW <span>{underReviewApplicant}</span>
            </h1>
            <h1 className="flex flex-col text-yellow-500">
              SHORTLISTED <span>{shortlistedApplicant}</span>
            </h1>
            <h1 className="flex flex-col text-green-500">
              HIRED <span>{hiredApplicant}</span>
            </h1>
            <h1 className="flex flex-col text-red-500">
              REJECTED <span>{rejectedApplicant}</span>
            </h1>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default AdminProfile;
