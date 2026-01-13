import Link from "next/link";
import { Button } from "../../shadcnui/button";
import { auth } from "@/lib/betterAuth/auth";
import { headers } from "next/headers";
import ApplicantHeader from "./ApplicantHeader";
import prisma from "@/lib/database/dbClient";

const DynamicHeader = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true },
  });

  if (!user) {
    return;
  }

  if (session && user.role === "ADMIN") {
    return (
      <>
        <Button
          asChild
          variant={"outline"}
          className="hover:underline">
          <Link href={"/admin"}>Dashboard</Link>
        </Button>
        {/* <ApplicantHeader /> */}
      </>
    );
  }

  if (session && user.role === "USER") {
    return (
      <>
        <Button
          asChild
          variant={"outline"}
          className="hover:underline">
          <Link href={"/user/profile"}>Dashboard</Link>
        </Button>
        <ApplicantHeader />
      </>
    );
  }

  return (
    <>
      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"#"}>Login</Link>
      </Button>

      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"#"}>Register</Link>
      </Button>
    </>
  );
};

export default DynamicHeader;
