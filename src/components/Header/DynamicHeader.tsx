import Link from "next/link";
import { Button } from "../shadcnui/button";
import { auth } from "@/lib/betterAuth/auth";
import { headers } from "next/headers";

const DynamicHeader = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return;
  }

  if (session) {
    <Button
      asChild
      variant={"outline"}
      className="hover:underline">
      <Link href={"#"}>Dashboard</Link>
    </Button>;
  }

  return (
    <>
      <Button
        asChild
        variant={"outline"}
        className="hover:underline">
        <Link href={"#"}>Total Application</Link>
      </Button>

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
