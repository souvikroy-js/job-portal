import Header from "@/components/Header/AllUser/Header";
import { PageLayoutProps } from "@/lib/type";

const layout = ({ children }: PageLayoutProps) => {
  return (
    <>
      <Header />
      <main className="mx-auto my-12 max-w-7xl bg-gray-300/25 px-6 dark:bg-zinc-900/25">
        {children}
      </main>
    </>
  );
};

export default layout;
