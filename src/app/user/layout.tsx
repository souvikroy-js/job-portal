import Header from "@/components/Header/User/Header";
import prisma from "@/lib/database/dbClient";
import { PageLayoutProps } from "@/lib/type";
import { redirect } from "next/navigation";

const layout = async ({ children }: PageLayoutProps) => {
  const { role } = await prisma.user.findFirstOrThrow({
    select: { role: true },
  });

  if (role !== "USER") {
    redirect("/admin");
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
