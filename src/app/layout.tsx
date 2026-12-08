import type { Metadata } from "next";
import "./globals.css";
import { EduManageProvider } from "@/lib/store";
import { Toaster } from "@/components/ui/overlays";

export const metadata: Metadata = {
  title: "EduManage — Modern School ERP",
  description:
    "Unified School Management System for Administrators, Teachers, and Parents.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#111827]">
        <EduManageProvider>
          {children}
          <Toaster />
        </EduManageProvider>
      </body>
    </html>
  );
}
