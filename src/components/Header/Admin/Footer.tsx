import { Button } from "@/components/shadcnui/button";
import Link from "next/link";
import DynamicHeader from "../AllUser/DynamicHeader";

const Footer = () => {
  return (
    <footer className="fixed right-0 bottom-0 left-0 flex items-center justify-center gap-2 border-t bg-white p-4 md:hidden dark:bg-black">
      <Button
        asChild
        variant={"outline"}>
        <Link
          href={"/admin/createJob"}
          className="hover:underline">
          Create Job
        </Link>
      </Button>

      <Button
        asChild
        variant={"outline"}>
        <Link
          href={"/admin/viewApplicants"}
          className="hover:underline">
          View Applicants
        </Link>
      </Button>

      <DynamicHeader />
    </footer>
  );
};

export default Footer;
