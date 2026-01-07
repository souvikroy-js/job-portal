import Header from "@/components/Header/Admin/Header";
import { PageLayoutProps } from "@/lib/type";

const layout = ({ children }: PageLayoutProps) => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-3">{children}</main>
    </>
  );
};

export default layout;
