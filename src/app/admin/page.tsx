import AdminProfile from "@/components/Profile/AdminProfile";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Next.js Starter Fullstack",
  description: "Production grade Fullstack Next.js starter template",
};

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return;
  }

  const { user } = session;

  const totalJob = await prisma.job.count();

  const totalApplicant = await prisma.application.count();

  const pendingApplicant = await prisma.application.count({
    where: { status: "PENDING" },
  });

  return (
    <section className="h-[87dvh] bg-gray-300/25 p-4 dark:bg-zinc-900/25">
      <AdminProfile
        admin={user}
        totalJob={totalJob}
        totalApplicant={totalApplicant}
        pendingApplicant={pendingApplicant}
      />
    </section>
  );
};

export default page;
