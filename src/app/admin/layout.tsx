import Footer from "@/components/Header/Admin/Footer";
import Header from "@/components/Header/Admin/Header";
import { auth } from "@/lib/betterAuth/auth";
import { PageLayoutProps } from "@/lib/type";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const layout = async ({ children }: PageLayoutProps) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return redirect("/auth/login");
  }

  if (session.user.role !== "ADMIN") {
    return redirect("/user");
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
