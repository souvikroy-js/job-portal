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

  const { role } = await prisma.user.findFirstOrThrow({
    select: { role: true },
  });

  if (session && role === "ADMIN") {
    return (
      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"/admin"}>Dashboard</Link>
      </Button>
    );
  }

  if (session && role === "USER") {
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
        <Link href={"/user/login"}>Login</Link>
      </Button>

      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"/user/register"}>Register</Link>
      </Button>
    </>
  );
};

export default DynamicHeader;
