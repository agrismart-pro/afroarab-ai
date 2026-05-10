import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import LanguageProvider from "@/components/providers/LanguageProvider";
import Sidebar from "@/components/layout/Sidebar";
import SettingsModal from "@/components/modals/SettingsModal";
import AuthModal from "@/components/modals/AuthModal";
import HelpModal from "@/components/modals/HelpModal";

const montserrat = Montserrat({
  subsets: ["latin"], 
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AfroArab AI",
  description: "Empowering Youth through Localized and Culturally Rooted AI",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${montserrat.variable} font-montserrat antialiased`}>
        <LanguageProvider>
          <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar />
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </div>
          <SettingsModal />
          <AuthModal />
          <HelpModal />
        </LanguageProvider>
      </body>
    </html>
  );
}