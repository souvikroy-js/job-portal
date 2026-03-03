// import { MailIcon, User } from "lucide-react";
// import { Card, CardContent } from "../shadcnui/card";

// type AdminProfileProps = {
//   admin: { name: string; email: string };
//   totalJob: number;
//   totalApplicant: number;
//   appliedApplicant: number;
//   underReviewApplicant: number;
//   shortlistedApplicant: number;
//   hiredApplicant: number;
//   rejectedApplicant: number;
// };

// const AdminProfile = ({
//   admin,
//   totalJob,
//   totalApplicant,
//   appliedApplicant,
//   underReviewApplicant,
//   shortlistedApplicant,
//   hiredApplicant,
//   rejectedApplicant,
// }: AdminProfileProps) => {
//   const userName = admin.name;
//   const nameArray = userName.split(" ");
//   const charactersArray = nameArray.map((n) => {
//     return n.charAt(0);
//   });

//   return (
//     <>
//       <div className="flex flex-col gap-4 py-4">
//         <div className="flex aspect-square h-50 w-50 items-center justify-center rounded-full bg-neutral-100 ring-2 ring-cyan-500 dark:bg-neutral-800/50">
//           <span className="text-5xl font-semibold">
//             {charactersArray.join("")}
//           </span>
//         </div>

//         <div className="flex flex-col gap-2 border-b">
//           <div className="flex items-center gap-2 text-2xl">
//             <User /> <span>{admin.name}</span>
//           </div>
//           <div className="flex items-center gap-2 py-2 text-xl">
//             <MailIcon /> <span>{admin.email}</span>
//           </div>
//         </div>

//         {/* mobile */}
//         <div className="overflow-x-auto">
//           <Card className="min-w-150 sm:hidden sm:min-w-full">
//             <CardContent className="grid grid-cols-6 place-items-center gap-8 text-center text-sm">
//               <div className="grid border-r p-2">
//                 <h1 className="whitespace-nowrap">
//                   Total Jobs : <span>{totalJob}</span>
//                 </h1>
//                 <h1 className="whitespace-nowrap">
//                   Total Applicants : <span> {totalApplicant}</span>
//                 </h1>
//               </div>

//               <h1 className="flex flex-col text-gray-500">
//                 APPLIED <span>{appliedApplicant}</span>
//               </h1>
//               <h1 className="flex flex-col text-blue-500">
//                 UNDER_REVIEW <span>{underReviewApplicant}</span>
//               </h1>
//               <h1 className="flex flex-col text-yellow-500">
//                 SHORTLISTED <span>{shortlistedApplicant}</span>
//               </h1>
//               <h1 className="flex flex-col text-green-500">
//                 HIRED <span>{hiredApplicant}</span>
//               </h1>
//               <h1 className="flex flex-col text-red-500">
//                 REJECTED <span>{rejectedApplicant}</span>
//               </h1>
//             </CardContent>
//           </Card>
//         </div>

//         {/* desktop */}
//         <Card className="hidden sm:flex">
//           <CardContent className="grid grid-cols-6 place-items-center text-center">
//             <div className="grid border-r p-2">
//               <h1 className="">
//                 Total Jobs : <span>{totalJob}</span>
//               </h1>
//               <h1 className="">
//                 Total Applicants : <span> {totalApplicant}</span>
//               </h1>
//             </div>

//             <h1 className="flex flex-col text-gray-500">
//               APPLIED <span>{appliedApplicant}</span>
//             </h1>
//             <h1 className="flex flex-col text-blue-500">
//               UNDER_REVIEW <span>{underReviewApplicant}</span>
//             </h1>
//             <h1 className="flex flex-col text-yellow-500">
//               SHORTLISTED <span>{shortlistedApplicant}</span>
//             </h1>
//             <h1 className="flex flex-col text-green-500">
//               HIRED <span>{hiredApplicant}</span>
//             </h1>
//             <h1 className="flex flex-col text-red-500">
//               REJECTED <span>{rejectedApplicant}</span>
//             </h1>
//           </CardContent>
//         </Card>
//       </div>
//     </>
//   );
// };

// export default AdminProfile;

import {
  Mail,
  User,
  Briefcase,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  ClipboardList,
  Shield,
} from "lucide-react";
import { Card, CardContent } from "../shadcnui/card";
import { Badge } from "../shadcnui/badge";
import { Separator } from "../shadcnui/separator";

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
  const initials = admin.name
    .split(" ")
    .map((n) => n.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-full max-w-5xl">
      <Card className="border-border bg-card overflow-hidden">
        {/* Top Accent */}
        <div className="h-1 w-full bg-cyan-600" />

        <CardContent className="p-6">
          {/* Avatar + Name */}
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="relative">
              <div className="bg-muted flex h-24 w-24 items-center justify-center rounded-full text-3xl font-bold ring-2 ring-cyan-600 ring-offset-2">
                {initials}
              </div>
              <span className="ring-card absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-600 ring-2">
                <Shield className="h-3 w-3 text-white" />
              </span>
            </div>

            <div className="text-center">
              <h2 className="text-[20px] font-bold tracking-tight">
                {admin.name}
              </h2>
              <Badge
                variant="secondary"
                className="mt-1 text-xs">
                Administrator
              </Badge>
            </div>
          </div>

          <Separator className="mb-6" />

          {/* Info Section */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="bg-muted flex h-9 w-9 items-center justify-center rounded-md">
                <User className="text-muted-foreground h-4 w-4" />
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
                  Full Name
                </p>
                <p className="font-semibold">{admin.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-muted flex h-9 w-9 items-center justify-center rounded-md">
                <Mail className="text-muted-foreground h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
                  Email
                </p>
                <p className="truncate font-semibold">{admin.email}</p>
              </div>
            </div>
          </div>

          <Separator className="mb-6" />

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Total Jobs */}
            <StatCard
              icon={<Briefcase className="h-4 w-4 text-blue-600" />}
              label="Total Jobs"
              value={totalJob}
            />

            {/* Total Applicants */}
            <StatCard
              icon={<Users className="h-4 w-4 text-purple-600" />}
              label="Total Applicants"
              value={totalApplicant}
            />

            {/* Applied */}
            <StatCard
              icon={<ClipboardList className="h-4 w-4 text-gray-500" />}
              label="Applied"
              value={appliedApplicant}
            />

            {/* Under Review */}
            <StatCard
              icon={<Clock className="h-4 w-4 text-blue-500" />}
              label="Under Review"
              value={underReviewApplicant}
            />

            {/* Shortlisted */}
            <StatCard
              icon={<CheckCircle className="h-4 w-4 text-yellow-500" />}
              label="Shortlisted"
              value={shortlistedApplicant}
            />

            {/* Hired */}
            <StatCard
              icon={<CheckCircle className="h-4 w-4 text-green-600" />}
              label="Hired"
              value={hiredApplicant}
            />

            {/* Rejected */}
            <StatCard
              icon={<XCircle className="h-4 w-4 text-red-600" />}
              label="Rejected"
              value={rejectedApplicant}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminProfile;

/* Reusable Stat Card */
const StatCard = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) => (
  <div className="border-border bg-muted/50 hover:bg-muted flex items-center justify-between rounded-lg border px-4 py-3 transition">
    <div className="flex items-center gap-3">
      <div className="bg-background flex h-9 w-9 items-center justify-center rounded-md">
        {icon}
      </div>
      <div>
        <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
          {label}
        </p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </div>
  </div>
);
