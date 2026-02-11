import Link from "next/link";
import ThemeToggleButton from "../../Buttons/ThemeToggleButton";
import LogoutButton from "@/components/Buttons/LogoutButton";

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
            <Link
              href={"/admin"}
              className="hover:underline">
              Dashboard
            </Link>

            <Link
              href={"/admin/createJob"}
              className="hover:underline">
              Create Job
            </Link>

            <Link
              href={"/admin/viewApplicants"}
              className="hover:underline">
              View Applicants
            </Link>
          </div>
          <LogoutButton />

          <ThemeToggleButton />
        </nav>
      </div>
    </header>
  );
};

export default Header;
