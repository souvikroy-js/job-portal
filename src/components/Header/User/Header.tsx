import Link from "next/link";
import ThemeToggleButton from "../../Buttons/ThemeToggleButton";
import DynamicHeader from "../AllUser/DynamicHeader";
import LogoutButton from "@/components/Buttons/LogoutButton";
import { Button } from "@/components/shadcnui/button";

const Header = () => {
  return (
    <header
      className="fixed top-0 right-0 left-0 z-50 border-b shadow"
      aria-label="app-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href={"/"}>
          <h1
            className="text-xl font-semibold sm:text-2xl"
            aria-label="App Name">
            Job Portal App
          </h1>
        </Link>

        <nav className="flex items-center gap-4">
          <div className="hidden items-center gap-4 sm:flex">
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
          </div>

          <ThemeToggleButton />
        </nav>
      </div>
    </header>
  );
};

export default Header;
