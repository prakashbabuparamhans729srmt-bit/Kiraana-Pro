'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mic, Bot, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { kiranaAssistant } from '@/ai/flows/kirana-assistant';
import VoiceSearchModal from '@/components/common/VoiceSearchModal';

type Message = {
  id: number;
  sender: 'bot' | 'user';
  text: string;
};

export default function AiAssistantPage() {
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
    if(messages.length > 1){
        setTimeout(() => scrollToBottom(), 100);
    }
  }, [messages]);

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
      const currentChatHistory = [...messages, userMessage].slice(1).map(msg => ({
        role: msg.sender === 'bot' ? ('model' as const) : ('user' as const),
        content: msg.text,
      }));

      const result = await kiranaAssistant({
        query: userMessage.text,
        chatHistory: currentChatHistory,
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
  }

  const handleSend = () => {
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
        if(transcript.trim()){
            sendMessage(transcript);
        }
  };

  return (
    <>
      <div className="flex flex-col h-[calc(100vh-8rem)]">
        <Card className="flex flex-col flex-1 w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot />
              AI असिस्टेंट
            </CardTitle>
          </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                <div className="space-y-4 pr-4">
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
            </CardContent>
          <CardFooter className="border-t pt-6">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSend();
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
          </CardFooter>
        </Card>
      </div>
       <VoiceSearchModal
        open={isVoiceModalOpen}
        onOpenChange={setIsVoiceModalOpen}
        onTranscript={handleVoiceResult}
      />
    </>
  );
}
