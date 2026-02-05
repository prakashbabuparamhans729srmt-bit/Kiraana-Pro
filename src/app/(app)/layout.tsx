import React from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/common/AppSidebar";
import FloatingChatbotButton from "@/components/common/FloatingChatbotButton";
import AppHeader from "@/components/common/AppHeader";
import { AppProvider } from "@/lib/app-provider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <AppHeader />
          <main className="flex-1 p-4 md:p-8">
            {children}
          </main>
        </SidebarInset>
        <FloatingChatbotButton />
      </SidebarProvider>
    </AppProvider>
  );
}
