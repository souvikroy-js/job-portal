import Header from "@/components/Header/Admin/Header";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { PageLayoutProps } from "@/lib/type";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const layout = async ({ children }: PageLayoutProps) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/user/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true },
  });

  if (user?.role !== "ADMIN") {
    redirect("/user/profile");
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-14">{children}</main>
    </>
  );
};

export default layout;
