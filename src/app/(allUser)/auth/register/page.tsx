import RegisterForm from "@/components/Forms/RegisterForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register page | Job portal app",
  description: "Register page of job portal app",
};

const page = () => {
  return (
    <section className="grid h-[82dvh] place-items-center">
      <Card className="w-full max-w-md drop-shadow-lg dark:drop-shadow-lg dark:drop-shadow-gray-700">
        <CardHeader className="gap-3">
          <CardTitle className="text-center text-2xl font-semibold sm:text-3xl">
            Create Account
          </CardTitle>

          <CardDescription className="text-center leading-5 sm:text-lg">
            Enter your details below to register your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <RegisterForm />
        </CardContent>

        <CardFooter className="grid place-items-center font-light sm:text-xl">
          You already have an account?
          <div>
            Please
            <Link
              href={"/auth/login"}
              className="mx-2 text-blue-600 underline hover:font-normal">
              Login
            </Link>
            Now .
          </div>
        </CardFooter>
      </Card>
    </section>
  );
};

export default page;
