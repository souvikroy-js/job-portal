import Header from "@/components/Header/AllUser/Header";
import DynamicHeader from "@/components/Header/AllUser/DynamicHeader";
import { PageLayoutProps } from "@/lib/type";

const layout = ({ children }: PageLayoutProps) => {
  return (
    <>
      <Header />
      <main className="mx-auto my-12 max-w-7xl px-6 py-6">{children}</main>

      <div className="fixed right-0 bottom-0 left-0 flex justify-center gap-4 border-t bg-white p-4 md:hidden dark:bg-black">
        <DynamicHeader />
      </div>
    </>
  );
};

export default layout;
