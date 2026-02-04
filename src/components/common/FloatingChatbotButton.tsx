"use client";

import Link from "next/link";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingChatbotButton() {
  return (
    <Link href="/ai-assistant" passHref>
      <Button
        size="icon"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary shadow-lg hover:bg-primary/90 z-50"
        aria-label="Open AI Assistant"
      >
        <Bot className="h-8 w-8" />
      </Button>
    </Link>
  );
}
