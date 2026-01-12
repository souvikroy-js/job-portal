import AdminProfileForm from "@/components/Forms/AdminProfileForm";
import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import { auth } from "@/lib/betterAuth/auth";
import { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";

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

  const {
    user: { name },
  } = session;

  return (
    <section className="grid h-[90dvh] place-items-center">
      <Card className="w-sm">
        <CardHeader className="flex justify-center">
          <Image
            src={"https://placehold.co/200x200"}
            alt="img"
            height={200}
            width={200}
            className="aspect-square h-50 w-50 rounded-full"
          />
        </CardHeader>
        <CardContent>
          {/* <div className="">Name: Admin </div>
          <div className="">Email: admin@gmail.com </div> */}

          <AdminProfileForm Username={name} />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
