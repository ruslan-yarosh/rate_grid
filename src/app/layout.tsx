import { rubik } from "../ui/fonts";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import "./globals.css";
import { ThemeProvider } from "next-themes";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode,
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${rubik.className} bg-page text-main-text`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" storageKey='theme' enableSystem>
          <div className="page-wrapper">
            <Header />
            {children}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
