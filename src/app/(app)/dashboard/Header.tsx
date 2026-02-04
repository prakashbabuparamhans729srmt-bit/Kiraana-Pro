'use client';

import React from "react";
import Link from "next/link";
import { Bell, Bot, BarChart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

function DashboardHeader() {
  const { toast } = useToast();

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex-1">
          <h1 className="font-semibold text-xl">नमस्ते राजू जी! 🏪</h1>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => toast({ title: "सूचनाएं", description: "जल्द ही यह सुविधा उपलब्ध होगी।" })}>
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <Button asChild variant="ghost" size="icon">
          <Link href="/ai-assistant">
            <Bot className="h-5 w-5" />
            <span className="sr-only">AI Assistant</span>
          </Link>
        </Button>
        <Button asChild variant="ghost" size="icon">
          <Link href="/analytics">
            <BarChart className="h-5 w-5" />
            <span className="sr-only">Reports</span>
          </Link>
        </Button>
        <Button asChild variant="ghost" size="icon">
          <Link href="/profile">
            <User className="h-5 w-5" />
            <span className="sr-only">Profile</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}

export default React.memo(DashboardHeader);
