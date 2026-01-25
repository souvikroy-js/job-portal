import { MailIcon, User } from "lucide-react";

type AdminProfileProps = {
  admin: { name: string; email: string };
  totalJob: number;
  totalApplicant: number;
  pendingApplicant: number;
};

const AdminProfile = ({
  admin,
  totalJob,
  totalApplicant,
  pendingApplicant,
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

        <div className="underline">
          Total Jobs : <span>{totalJob}</span>
        </div>
        <div className="underline">
          Total Applicants : <span>{totalApplicant}</span>
        </div>
        <div className="underline">
          Pending : <span>{pendingApplicant}</span>
        </div>
      </div>
    </>
  );
};

export default AdminProfile;
