import AdminProfile from "@/components/Profile/AdminProfile";
import { auth } from "@/lib/betterAuth/auth";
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

  return (
    <section className="h-[87dvh]">
      <AdminProfile admin={user} />
    </section>
  );
};

export default page;
