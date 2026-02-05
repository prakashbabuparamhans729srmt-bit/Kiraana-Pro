'use client';

import { useState } from 'react';
import { kiranaAssistant } from '@/ai/flows/kirana-assistant';

export type Message = {
  id: number;
  sender: 'bot' | 'user';
  text: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    sender: 'bot',
    text: 'नमस्ते! मैं आपका AI असिस्टेंट हूँ। मैं आपकी क्या मदद कर सकता हूँ?',
  },
];

export function useChat() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: 'user',
      text: text,
    };
    
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setLoading(true);

    try {
      const chatHistory = updatedMessages.slice(1).map(msg => ({
        role: msg.sender === 'bot' ? ('model' as const) : ('user' as const),
        content: msg.text,
      }));

      const result = await kiranaAssistant({
        query: userMessage.text,
        chatHistory: chatHistory,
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

  return {
    messages,
    inputValue,
    loading,
    setInputValue,
    sendMessage,
  };
}
