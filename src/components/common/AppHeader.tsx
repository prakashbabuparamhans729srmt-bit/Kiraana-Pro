'use client';

import React from "react";
import Link from "next/link";
import { Bell, Bot, BarChart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { SidebarTrigger } from "@/components/ui/sidebar";
import AppLogo from "./AppLogo";


function AppHeader() {
  const { toast } = useToast();

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background/95 px-4 sticky top-0 z-30 lg:h-[60px]">
      <div className="lg:hidden">
        <SidebarTrigger />
      </div>

      <div className="lg:hidden">
         <Link href="/" className="flex items-center gap-2 font-semibold">
            <AppLogo />
         </Link>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => toast({ title: "सूचनाएं", description: "जल्द ही यह सुविधा उपलब्ध होगी।" })}>
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <Button asChild variant="ghost" size="icon" className="rounded-full">
          <Link href="/ai-assistant">
            <Bot className="h-5 w-5" />
            <span className="sr-only">AI Assistant</span>
          </Link>
        </Button>
        <Button asChild variant="ghost" size="icon" className="rounded-full">
          <Link href="/analytics">
            <BarChart className="h-5 w-5" />
            <span className="sr-only">Reports</span>
          </Link>
        </Button>
        <Button asChild variant="ghost" size="icon" className="rounded-full">
          <Link href="/profile">
            <User className="h-5 w-5" />
            <span className="sr-only">Profile</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}

export default React.memo(AppHeader);
