import { auth } from "@/lib/betterAuth/auth";
import { headers } from "next/headers";
import Link from "next/link";
import { Button } from "../../shadcnui/button";

const DynamicHeader = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return (
      <>
        <Button
          asChild
          variant="outline">
          <Link href="/auth/login">Login</Link>
        </Button>

        <Button
          asChild
          variant="outline">
          <Link href="/auth/register">Register</Link>
        </Button>
      </>
    );
  }

  const {
    user: { role },
  } = session;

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
      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"/user"}>Dashboard</Link>
      </Button>
    );
  }

  return <></>;
};

export default DynamicHeader;
