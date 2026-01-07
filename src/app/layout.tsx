import ThemeProvider from "@/components/Providers/ThemeProvider";
import { PageLayoutProps } from "@/lib/type";
import "./globals.css";
import Header from "@/components/Header/Header";

const RootLayout = ({ children }: PageLayoutProps) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute={"class"}
          defaultTheme="dark"
          enableSystem={false}>
          <main className="mx-auto max-w-7xl px-6 py-3">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
