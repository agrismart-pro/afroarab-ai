'use client';

import { useState, useRef, FormEvent, KeyboardEvent } from 'react';
import { Send, Mic } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface InputBarProps {
  onSubmit: (message: string) => void;
  isLoading: boolean;
}

export default function InputBar({ onSubmit, isLoading }: InputBarProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { t } = useAppStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSubmit(input);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <form onSubmit={handleSubmit} className="flex items-end gap-3 bg-surface/80 backdrop-blur-xl border border-white/5 rounded-2xl p-3 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:border-primary-gold/30 focus-within:shadow-[0_0_20px_rgba(212,175,55,0.1)]">
          <button type="button" className="p-2 text-gray-500 hover:text-primary-gold transition-colors rounded-lg hover:bg-white/5 mb-0.5" aria-label="Voice Input"><Mic size={20} /></button>
          <textarea ref={textareaRef} value={input} onChange={handleInputChange} onKeyDown={handleKeyDown} placeholder={t('placeholder')} rows={1} className="flex-1 bg-transparent resize-none outline-none max-h-36 text-gray-100 placeholder:text-gray-600 py-2 text-sm leading-relaxed" />
          <button type="submit" disabled={!input.trim() || isLoading} className={`p-2 rounded-xl transition-all duration-200 mb-0.5 ${ input.trim() ? 'bg-primary-gold text-black hover:bg-primary-gold-hover scale-105 shadow-[0_0_10px_rgba(212,175,55,0.4)]' : 'text-gray-600 cursor-default' }`} aria-label="Send message"><Send size={20} /></button>
        </form>
      </div>
    </div>
  );
}