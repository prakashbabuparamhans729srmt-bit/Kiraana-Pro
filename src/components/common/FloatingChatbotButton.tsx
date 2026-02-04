"use client";

import React, { useState } from "react";
import { Mic, Bot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Mock chat messages
const messages = [
  {
    id: 1,
    sender: "bot",
    text: "नमस्ते! मैं आपका AI असिस्टेंट हूँ। मैं आपकी क्या मदद कर सकता हूँ?",
  },
  {
    id: 2,
    sender: "user",
    text: "मुझे सबसे ज्यादा बिकने वाले प्रोडक्ट्स दिखाओ।",
  },
    {
    id: 3,
    sender: "bot",
    text: "ज़रूर, आज के टॉप सेलर्स हैं: चावल, दूध, और ब्रेड।",
  },
];

function FloatingChatbotButton() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const userAvatar = PlaceHolderImages.find(img => img.id === 'chatbot-user-avatar');

  const handleSend = () => {
    toast({
      title: "संदेश भेजा गया",
      description: "AI असिस्टेंट जल्द ही जवाब देगा।",
    });
  };

  const handleMic = () => {
    toast({
      title: "वॉयस इनपुट",
      description: "यह सुविधा जल्द ही उपलब्ध होगी।",
    });
  };


  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary shadow-lg hover:bg-primary/90 z-50"
          aria-label="Open AI Assistant"
        >
          <Bot className="h-8 w-8" />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col p-0 w-full max-w-md">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2">
            <Bot />
            AI असिस्टेंट
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-end gap-2",
                  message.sender === "user" ? "justify-end" : ""
                )}
              >
                {message.sender === "bot" && (
                  <Avatar className="h-8 w-8">
                     <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "rounded-lg px-3 py-2 max-w-xs",
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                 {message.sender === "user" && (
                  <Avatar className="h-8 w-8">
                     <AvatarImage src={userAvatar?.imageUrl} alt="User" />
                     <AvatarFallback>आप</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <SheetFooter className="p-4 border-t bg-background">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex w-full items-center gap-2"
          >
            <Input
              type="text"
              placeholder="आपका सवाल..."
              className="flex-1"
            />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
            <Button type="button" variant="outline" size="icon" onClick={handleMic}>
              <Mic className="h-4 w-4" />
              <span className="sr-only">Use Microphone</span>
            </Button>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export default React.memo(FloatingChatbotButton);
