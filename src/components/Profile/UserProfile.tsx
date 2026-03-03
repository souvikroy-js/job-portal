// import { MailIcon, User } from "lucide-react";

// type UserProfileProps = {
//   user: { name: string; email: string };
//   totalApplicant: number;
// };

// const UserProfile = ({ user, totalApplicant }: UserProfileProps) => {
//   const userName = user.name;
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
//             <User /> <span>{user.name}</span>
//           </div>
//           <div className="flex items-center gap-2 py-2 text-xl">
//             <MailIcon /> <span>{user.email}</span>
//           </div>
//         </div>

//         <div className="underline">
//           Total Application : <span>{totalApplicant}</span>
//         </div>
//       </div>
//     </>
//   );
// };

// export default UserProfile;

import { Mail, User, Briefcase, ChevronRight, Shield } from "lucide-react";
import { Card, CardContent } from "../shadcnui/card";
import { Badge } from "../shadcnui/badge";
import { Separator } from "../shadcnui/separator";

type UserProfileProps = {
  user: { name: string; email: string };
  totalApplicant: number;
};

const UserProfile = ({ user, totalApplicant }: UserProfileProps) => {
  const initials = user.name
    .split(" ")
    .map((n) => n.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-full max-w-sm">
      <Card className="border-border bg-card overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-blue-600" />

        <CardContent className="p-6">
          {/* Avatar + verified badge */}
          <div className="mb-5 flex flex-col items-center gap-3">
            <div className="relative">
              <div className="bg-muted text-card-foreground ring-offset-card flex h-24 w-24 items-center justify-center rounded-full text-3xl font-bold ring-2 ring-blue-600 ring-offset-2 select-none">
                {initials}
              </div>
              <span className="ring-card absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 ring-2">
                <Shield className="h-3 w-3 text-white" />
              </span>
            </div>

            <div className="text-center">
              <h2 className="text-card-foreground text-[20px] leading-tight font-bold tracking-tight">
                {user.name}
              </h2>
              <Badge
                variant="secondary"
                className="mt-1 text-[11px] font-medium">
                Job Seeker
              </Badge>
            </div>
          </div>

          <Separator className="mb-5" />

          {/* Info rows */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
                <User className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground text-[10px] font-semibold tracking-wider uppercase">
                  Full Name
                </span>
                <span className="text-card-foreground text-[14px] font-semibold">
                  {user.name}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
                <Mail className="h-4 w-4" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-muted-foreground text-[10px] font-semibold tracking-wider uppercase">
                  Email
                </span>
                <span className="text-card-foreground truncate text-[14px] font-semibold">
                  {user.email}
                </span>
              </div>
            </div>
          </div>

          <Separator className="my-5" />

          {/* Total applications stat */}
          <div className="bg-muted/50 border-border flex items-center justify-between rounded-lg border px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600/10">
                <Briefcase className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground text-[10px] font-semibold tracking-wider uppercase">
                  Total Applications
                </span>
                <span className="text-card-foreground text-[18px] leading-tight font-bold">
                  {totalApplicant}
                </span>
              </div>
            </div>
            <ChevronRight className="text-muted-foreground h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;
