'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mic, Bot, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { kiranaAssistant } from '@/ai/flows/kirana-assistant';
import VoiceSearchModal from './VoiceSearchModal';

type Message = {
  id: number;
  sender: 'bot' | 'user';
  text: string;
};

function FloatingChatbotButton() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const userAvatar = PlaceHolderImages.find(
    img => img.id === 'sidebar-user-avatar'
  );
  const botAvatar = PlaceHolderImages.find(img => img.id === 'bot-avatar');

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'नमस्ते! मैं आपका AI असिस्टेंट हूँ। मैं आपकी क्या मदद कर सकता हूँ?',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    if (open && messages.length > 1) {
      setTimeout(() => scrollToBottom(), 100);
    }
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: 'user',
      text: text,
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      const chatHistory = [...messages, userMessage].slice(1).map(msg => ({
        role: msg.sender === 'bot' ? ('model' as const) : ('user' as const),
        content: msg.text,
      }));

      const result = await kiranaAssistant({
        query: userMessage.text,
        chatHistory,
      });

      if (result.response) {
        const botMessage: Message = {
          id: Date.now() + 1,
          sender: 'bot',
          text: result.response,
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        throw new Error('AI ने कोई जवाब नहीं दिया।');
      }
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        sender: 'bot',
        text: 'माफ़ कीजिए, कुछ गड़बड़ हो गई। कृपया बाद में प्रयास करें।',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendFromInput = () => {
    sendMessage(inputValue);
  };

  const handleMic = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: 'destructive',
        title: 'Voice Recognition Not Supported',
        description: 'Your browser does not support voice recognition.',
      });
      return;
    }
    setIsVoiceModalOpen(true);
  };

  const handleVoiceResult = (transcript: string) => {
    if (transcript.trim()) {
      sendMessage(transcript);
    }
  };

  return (
    <>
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
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-end gap-2',
                    message.sender === 'user' ? 'justify-end' : ''
                  )}
                >
                  {message.sender === 'bot' && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={botAvatar?.imageUrl} alt="AI" />
                       <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'rounded-lg px-3 py-2 max-w-xs',
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  {message.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={userAvatar?.imageUrl} alt="User" />
                      <AvatarFallback>आप</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-end gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={botAvatar?.imageUrl} alt="AI" />
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg px-3 py-2 max-w-xs flex items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetFooter className="p-4 border-t bg-background">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSendFromInput();
              }}
              className="flex w-full items-center gap-2"
            >
              <Input
                type="text"
                placeholder="आपका सवाल..."
                className="flex-1"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                disabled={loading}
              />
              <Button type="submit" size="icon" disabled={loading || !inputValue.trim()}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="sr-only">Send</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleMic}
                disabled={loading}
              >
                <Mic className="h-4 w-4" />
                <span className="sr-only">Use Microphone</span>
              </Button>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <VoiceSearchModal
        open={isVoiceModalOpen}
        onOpenChange={setIsVoiceModalOpen}
        onTranscript={handleVoiceResult}
      />
    </>
  );
}

export default React.memo(FloatingChatbotButton);
