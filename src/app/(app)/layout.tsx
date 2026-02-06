import React from "react";
import dynamic from 'next/dynamic';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/common/AppSidebar";
import AppHeader from "@/components/common/AppHeader";
import AuthGuard from "./AuthGuard";
import { Skeleton } from "@/components/ui/skeleton";

const FloatingChatbotButton = dynamic(
  () => import('@/components/common/FloatingChatbotButton'),
  { 
    ssr: false,
    loading: () => <Skeleton className="fixed bottom-8 right-8 h-16 w-16 rounded-full" />
  }
);

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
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
    </AuthGuard>
  );
}
