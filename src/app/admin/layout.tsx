import Header from "@/components/Header/Admin/Header";
import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { PageLayoutProps } from "@/lib/type";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const layout = async ({ children }: PageLayoutProps) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) redirect("/auth/login");

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: session.user.id },
      select: { role: true },
    });

    if (user.role !== "USER") {
      redirect("/admin");
    }
  } catch (error) {
    console.log(error);
  }

  return (
    <>
      <Header />
      <main className="mx-auto my-12 max-w-7xl bg-gray-300/25 px-6 dark:bg-zinc-900/25">
        {children}
      </main>
    </>
  );
};

export default layout;
