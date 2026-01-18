import UserProfile from "@/components/UserProfile";
import { auth } from "@/lib/betterAuth/auth";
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

if (!session) redirect("/auth/login");

const { user } = session;

const page = () => {
  return (
    <section className="h-[87dvh]">
      <UserProfile user={user} />
    </section>
  );
};

export default page;
