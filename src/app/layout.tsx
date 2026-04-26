import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ImpactProvider } from "@/context/ImpactContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ImpactOS - A Living Map of Human Need & Action",
  description: "Prototype build for ImpactOS Hackathon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className={`${inter.className} min-h-full flex flex-col bg-slate-950 text-slate-50`}>
        <ImpactProvider>
          <Navbar />
          <main className="flex-1 w-full relative">
            {children}
          </main>
          <Footer />
        </ImpactProvider>
      </body>
    </html>
  );
}
