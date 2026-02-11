import LogoutButton from "@/components/Buttons/LogoutButton";
import Link from "next/link";

import DynamicHeader from "../AllUser/DynamicHeader";
import { Button } from "@/components/shadcnui/button";

const Footer = () => {
  return (
    <footer className="fixed right-0 bottom-0 left-0 flex items-center justify-center gap-2 border-t bg-white p-4 md:hidden dark:bg-black">
      <Button
        asChild
        variant={"outline"}>
        <Link
          href="/user/application"
          className="hover:underline">
          Total Application
        </Link>
      </Button>
      <DynamicHeader />

      <LogoutButton />
    </footer>
  );
};

export default Footer;
