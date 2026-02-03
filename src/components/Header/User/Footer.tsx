import Link from "next/link";
import DynamicHeader from "./DynamicHeader";
import LogoutButton from "@/components/Buttons/LogoutButton";

const Footer = () => {
  return (
    <footer className="fixed right-0 bottom-0 left-0 flex items-center justify-center gap-2 border-t bg-white p-4 md:hidden dark:bg-black">
      <Link
        href="/user/application"
        className="hover:underline">
        Total Application
      </Link>

      <DynamicHeader />

      <LogoutButton />
    </footer>
  );
};

export default Footer;
