import Header from "@/components/Header/AllUser/Header";
import { PageLayoutProps } from "@/lib/type";

const layout = ({ children }: PageLayoutProps) => {
  return (
    <>
      <Header />
      <main className="mx-auto my-12 max-w-7xl px-6">{children}</main>
    </>
  );
};

export default layout;
