'use client';

import { useAppContext } from '@/lib/app-provider';
export type { Message } from '@/lib/app-provider';

export function useChat() {
  const { messages, inputValue, loading, setInputValue, sendMessage } = useAppContext();
  
  return {
    messages,
    inputValue,
    loading,
    setInputValue,
    sendMessage,
  };
}
