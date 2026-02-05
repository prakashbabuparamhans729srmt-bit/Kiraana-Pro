'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { MicLargeIcon } from '@/components/icons/MicLargeIcon';
import { cn } from '@/lib/utils';

interface VoiceSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTranscript: (transcript: string) => void;
}

interface CustomWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}
declare const window: CustomWindow;

const VoiceSearchModal: React.FC<VoiceSearchModalProps> = ({
  open,
  onOpenChange,
  onTranscript,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error('Speech Recognition not supported');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false; // We want one final result
    recognition.interimResults = true;
    recognition.lang = 'hi-IN';

    recognition.onstart = () => {
      setIsListening(true);
      setInterimTranscript('बोलना शुरू करें...');
    };

    recognition.onend = () => {
      setIsListening(false);
      onOpenChange(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
      onOpenChange(false);
    };

    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      let interim = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      setInterimTranscript(finalTranscript || interim);

      if (finalTranscript) {
        onTranscript(finalTranscript);
        onOpenChange(false); // Close modal on final result
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript, onOpenChange]);

  useEffect(() => {
    if (open) {
      if (recognitionRef.current && !isListening) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.error('Speech recognition start error:', e);
        }
      }
    } else {
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
      }
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-black/80 border-none p-0 w-full h-full max-w-full flex items-center justify-center flex-col gap-8">
        <div
          className={cn(
            'relative rounded-full flex items-center justify-center transition-all duration-300',
            isListening ? 'w-48 h-48' : 'w-40 h-40 bg-muted/20'
          )}
        >
          <div
            className={cn(
              'absolute inset-0 rounded-full bg-primary/80 animate-pulse',
              !isListening && 'hidden'
            )}
          ></div>
          <MicLargeIcon className="w-24 h-24 text-white relative" />
        </div>
        <p className="text-white text-2xl font-medium min-h-[3rem] text-center px-4">
          {interimTranscript || (isListening ? 'सुन रहा है...' : ' ')}
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default VoiceSearchModal;
