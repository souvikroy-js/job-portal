import { auth } from "@/lib/betterAuth/auth";
import prisma from "@/lib/database/dbClient";
import { headers } from "next/headers";
import Link from "next/link";
import { Button } from "../../shadcnui/button";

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
          <Link href={"/user"}>Dashboard</Link>
        </Button>
      </>
    );
  }

  return (
    <>
      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"/auth/login"}>Login</Link>
      </Button>

      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"/auth/register"}>Register</Link>
      </Button>
    </>
  );
};

export default DynamicHeader;
