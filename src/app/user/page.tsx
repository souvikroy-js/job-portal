import UserProfile from "@/components/Profile/UserProfile";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "User page | Job portal app",
  description: "User page of job portal app",
};

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/auth/login");
  const { user } = session;

  const totalapplicant = await prisma.application.count({
    where: { userId: user.id },
  });

  return (
    <section className="h-[87dvh] bg-gray-300/25 p-4 dark:bg-zinc-900/25">
      <UserProfile
        user={user}
        totalApplicant={totalapplicant}
      />
    </section>
  );
};

export default page;
