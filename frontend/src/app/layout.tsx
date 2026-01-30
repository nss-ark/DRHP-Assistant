import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoDraft IPO - DRHP Drafting Assistant",
  description: "AI-powered DRHP drafting tool with drag-and-drop assembly from historical prospectuses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-slate-950 text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
