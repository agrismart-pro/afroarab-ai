import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import LanguageProvider from "@/components/providers/LanguageProvider";
import Sidebar from "@/components/layout/Sidebar";
import SettingsModal from "@/components/modals/SettingsModal";
import LoginModal from "@/components/modals/LoginModal";

const montserrat = Montserrat({
  subsets: ["latin"], 
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AfroArab",
  description: "Empowering Youth through Localized and Culturally Rooted AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${montserrat.variable} font-montserrat antialiased`}>
        <LanguageProvider>
          <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar />
            <main className="flex-1 flex flex-col overflow-hidden relative">
              {children}
            </main>
          </div>
          <SettingsModal />
          <LoginModal />
        </LanguageProvider>
      </body>
    </html>
  );
}