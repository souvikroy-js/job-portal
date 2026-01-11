import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Next.js Starter Fullstack",
  description: "Production grade Fullstack Next.js starter template",
};

const session = await auth.api.getSession({
  headers: await headers(),
});

if (!session) redirect("/user/login");

const user = await prisma.user.findUnique({
  where: { id: session.user.id },
  select: { role: true },
});

if (user?.role !== "USER") {
  redirect("/admin");
}

const page = () => {
  return <div>profile</div>;
};

export default page;
