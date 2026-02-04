import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/common/AppSidebar";
import FloatingChatbotButton from "@/components/common/FloatingChatbotButton";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <AppSidebar />
        <main className="lg:pl-72 pt-14 lg:pt-0 transition-all duration-300">
            {children}
        </main>
        <FloatingChatbotButton />
      </div>
    </SidebarProvider>
  );
}
