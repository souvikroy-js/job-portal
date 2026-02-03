import Footer from "@/components/Header/User/Footer";
import Header from "@/components/Header/User/Header";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { PageLayoutProps } from "@/lib/type";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const layout = async ({ children }: PageLayoutProps) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/auth/login");

  const { role } = await prisma.user.findUniqueOrThrow({
    where: { id: session.user.id },
    select: { role: true },
  });
  if (role !== "USER") {
    redirect("/admin");
  }

  return (
    <>
      <Header />
      <main className="mx-auto my-12 max-w-7xl px-6">{children}</main>
      <Footer />
    </>
  );
};

export default layout;
