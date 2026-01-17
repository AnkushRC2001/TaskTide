import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Google Fonts as requested
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TaskTide 🌊",
  description: "Ride the wave of productivity!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div style={{ display: "flex" }}>
          <Sidebar />
          <main style={{
            flex: 1,
            marginLeft: "250px",
            minHeight: "100vh",
            padding: "2rem"
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
