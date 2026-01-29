import { MailIcon, User } from "lucide-react";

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

        <div className="">
          Total Jobs : <span>{totalJob}</span>
        </div>
        <div className="">
          Total Applicants : <span>{totalApplicant}</span>
        </div>

        <div className="flex gap-4 text-center">
          <h1 className="flex flex-col text-gray-500">
            APPLIED |<span>{appliedApplicant}</span>
          </h1>

          <h1 className="flex flex-col text-blue-500">
            UNDER_REVIEW |<span>{underReviewApplicant}</span>
          </h1>

          <h1 className="flex flex-col text-yellow-500">
            SHORTLISTED |<span>{shortlistedApplicant}</span>
          </h1>

          <h1 className="flex flex-col text-green-500">
            HIRED |<span>{hiredApplicant}</span>
          </h1>

          <h1 className="flex flex-col text-red-500">
            REJECTED <span>{rejectedApplicant}</span>
          </h1>
        </div>
      </div>
    </>
  );
};

export default AdminProfile;
