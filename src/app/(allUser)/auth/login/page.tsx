import LoginForm from "@/components/Forms/LoginForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login page | Job portal app",
  description: "Login page of job portal app",
};

const page = async () => {
  const { role } = await prisma.user.findFirstOrThrow();

  return (
    <section className="grid h-[90dvh] place-items-center">
      <Card className="w-sm drop-shadow-lg sm:w-lg dark:drop-shadow-lg dark:drop-shadow-gray-700">
        <CardHeader className="gap-3">
          <CardTitle className="text-center text-3xl font-semibold">
            Welcome back !
          </CardTitle>

          <CardDescription className="text-center text-lg leading-5">
            Enter your email below to login your account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm role={role} />
        </CardContent>

        <CardFooter className="grid place-items-center text-xl font-light">
          You don&apos;t have an account?
          <div>
            Please
            <Link
              href={"/auth/register"}
              className="mx-2 text-blue-600 underline hover:font-normal">
              Register
            </Link>
            Now.
          </div>
        </CardFooter>
      </Card>
    </section>
  );
};

export default page;
