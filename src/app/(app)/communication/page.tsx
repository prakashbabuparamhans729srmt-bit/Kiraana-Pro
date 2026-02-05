'use client'

import { useState, useRef, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Send } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const customer3Avatar = PlaceHolderImages.find(img => img.id === 'customer-3-avatar');
const customer5Avatar = PlaceHolderImages.find(img => img.id === 'customer-5-avatar');
const userAvatar = PlaceHolderImages.find(img => img.id === 'sidebar-user-avatar');

const initialContacts = [
    {
        name: "सुनीता देवी",
        avatar: customer3Avatar?.imageUrl,
        lastMessage: "क्या 5 किलो आटा उपलब्ध है?",
        time: "10 मिनट पहले",
        unread: 1,
    },
    {
        name: "पूजा मेहता",
        avatar: customer5Avatar?.imageUrl,
        lastMessage: "धन्यवाद! ऑर्डर मिल गया।",
        time: "1 घंटा पहले",
        unread: 0,
    },
];

const initialMessages = [
    { sender: "customer", text: "नमस्ते, क्या 5 किलो आटा उपलब्ध है?"},
    { sender: "user", text: "हाँ सुनीता जी, उपलब्ध है। क्या मैं आपके लिए एक ऑर्डर बना दूँ?"},
];

type Message = {
    sender: 'user' | 'customer';
    text: string;
}

export default function CommunicationPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputValue, setInputValue] = useState('');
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
        if(messages.length > 2){
            setTimeout(() => scrollToBottom(), 100);
        }
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setMessages([...messages, { sender: 'user', text: inputValue }]);
            setInputValue('');
            
            // Simulate a bot reply
            setTimeout(() => {
                 setMessages(prev => [...prev, { sender: 'customer', text: "ठीक है, धन्यवाद!"}]);
            }, 1000);
        }
    }

  return (
     <div className="flex flex-col">
        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="flex items-center gap-4 text-2xl">
                <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-7 h-7 text-primary" />
                </div>
                कम्युनिकेशन & सपोर्ट
                </CardTitle>
                <CardDescription>
                यहाँ आप WhatsApp और अन्य चैनलों के माध्यम से ग्राहकों के साथ चैट कर सकते हैं।
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[calc(100vh-18rem)]">
            <Card className="md:col-span-1 flex flex-col">
                <CardHeader>
                    <CardTitle>चैट्स</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow p-0">
                    <ScrollArea className="h-full">
                        <div className="space-y-2">
                           {initialContacts.map((contact, index) => (
                               <button key={index} className={cn("flex items-center gap-3 p-4 w-full text-left hover:bg-muted", index === 0 && "bg-muted")}>
                                   <Avatar>
                                       <AvatarImage src={contact.avatar} />
                                       <AvatarFallback>{contact.name.substring(0,2)}</AvatarFallback>
                                   </Avatar>
                                   <div className="flex-grow">
                                       <p className="font-semibold">{contact.name}</p>
                                       <p className="text-sm text-muted-foreground truncate">{contact.lastMessage}</p>
                                   </div>
                                   <div className="text-right text-xs">
                                       <p className="text-muted-foreground">{contact.time}</p>
                                       {contact.unread > 0 && <span className="bg-primary text-primary-foreground rounded-full px-2 py-1 mt-1 inline-block">{contact.unread}</span>}
                                   </div>
                               </button>
                           ))}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
            <Card className="md:col-span-2 flex flex-col">
                 <CardHeader>
                    <CardTitle>सुनीता देवी</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <ScrollArea className="h-[calc(100vh-28rem)]" ref={scrollAreaRef}>
                         <div className="space-y-4 pr-4">
                            {messages.map((message, index) => (
                                <div key={index} className={cn("flex items-end gap-2", message.sender === 'user' ? 'justify-end' : '')}>
                                     {message.sender === 'customer' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={customer3Avatar?.imageUrl} alt="Customer" />
                                            <AvatarFallback>SD</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn('rounded-lg px-3 py-2 max-w-sm', message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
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
                         </div>
                    </ScrollArea>
                </CardContent>
                <CardFooter>
                    <form className="flex w-full items-center gap-2" onSubmit={handleSendMessage}>
                        <Input type="text" placeholder="अपना जवाब लिखें..." value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
                        <Button type="submit" size="icon" disabled={!inputValue.trim()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
