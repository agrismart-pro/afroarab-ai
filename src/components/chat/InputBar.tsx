'use client';

import { useState, useRef, FormEvent, KeyboardEvent } from 'react';
import { Send, Mic, Plus, ChevronDown } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface InputBarProps {
  onSubmit: (message: string) => void;
  isLoading: boolean;
}

const models = [
  { id: 'fast', name: 'Fast', desc: 'Quick responses' },
  { id: 'thinking', name: 'Thinking', desc: 'Deep analysis' },
  { id: 'pro', name: 'Pro', desc: 'Premium quality' },
];

export default function InputBar({ onSubmit, isLoading }: InputBarProps) {
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState('fast');
  const [showModels, setShowModels] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 bg-surface border border-white/5 rounded-2xl p-3 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:border-accent/20">
      
      <button type="button" onClick={handleFileClick} className="p-2 text-text-muted hover:text-accent transition-colors rounded-lg hover:bg-white/5 mb-0.5">
        <Plus size={20} />
      </button>
      <input type="file" ref={fileInputRef} className="hidden" />

      <textarea ref={textareaRef} value={input} onChange={handleInputChange} onKeyDown={handleKeyDown} placeholder={t('placeholder')} rows={1} className="flex-1 bg-transparent resize-none outline-none max-h-36 text-text-main placeholder:text-text-muted py-2 text-sm leading-relaxed" />
      
      <div className="relative">
        <button type="button" onClick={() => setShowModels(!showModels)} className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-accent hover:bg-white/5 transition-colors mb-1.5">
          {models.find(m => m.id === selectedModel)?.name}
          <ChevronDown size={14} />
        </button>
        {showModels && (
          <div className="absolute bottom-full left-0 mb-2 w-48 bg-surface border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
            {models.map((model) => (
              <button key={model.id} type="button" onClick={() => { setSelectedModel(model.id); setShowModels(false); }} className={`w-full text-left p-3 hover:bg-surface-hover transition-colors ${selectedModel === model.id ? 'text-accent' : 'text-text-muted'}`}>
                <div className="text-sm font-semibold flex items-center justify-between">{model.name} {selectedModel === model.id && <span className="w-2 h-2 bg-accent rounded-full"></span>}</div>
                <div className="text-[10px] opacity-70 mt-0.5">{model.desc}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <button type="button" className="p-2 text-text-muted hover:text-accent transition-colors rounded-lg hover:bg-white/5 mb-0.5"><Mic size={20} /></button>

      <button type="submit" disabled={!input.trim() || isLoading} className={`p-2 rounded-xl transition-all duration-200 mb-0.5 ${ input.trim() ? 'bg-accent text-black hover:bg-accent-hover scale-105' : 'text-text-muted cursor-default' }`}><Send size={20} /></button>

    </form>
  );
}