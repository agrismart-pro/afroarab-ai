"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { Compass, GraduationCap, Briefcase, Lightbulb, Bot, User } from "lucide-react";
import InputBar from "./InputBar";

export default function ChatInterface() {
  const { messages, addMessage, updateLastMessage, isLoading, setIsLoading, t } = useAppStore();

  const suggestions = [
    { icon: <GraduationCap size={18} className="text-primary-gold" />, titleKey: "sugTitle1", textKey: "sugText1" },
    { icon: <Briefcase size={18} className="text-primary-gold" />, titleKey: "sugTitle2", textKey: "sugText2" },
    { icon: <Compass size={18} className="text-primary-gold" />, titleKey: "sugTitle3", textKey: "sugText3" },
    { icon: <Lightbulb size={18} className="text-primary-gold" />, titleKey: "sugTitle4", textKey: "sugText4" },
  ];

  const handleSendMessage = async (inputText: string) => {
    addMessage("user", inputText);
    setIsLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...useAppStore.getState().messages.slice(0, -1), { role: "user", content: inputText }] }),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let aiResponse = '';
      addMessage("assistant", "");
      while (true) {
        const { done, value } = await reader!.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        aiResponse += chunk;
        updateLastMessage(aiResponse);
      }
    } catch (error) {
      updateLastMessage("Sorry, an error occurred. Please check your API Key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-4 pb-24 overflow-y-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col items-center gap-4 max-w-3xl w-full">
            <div className="flex flex-col items-center gap-2 mb-6">
              <h1 className="text-4xl font-bold text-primary-gold tracking-tight">{t('title')}</h1>
              <p className="text-text-muted text-lg text-center">{t('subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
              {suggestions.map((suggestion, index) => (
                <motion.button key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.1 }} onClick={() => handleSendMessage(t(suggestion.textKey))} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-surface-hover hover:border-primary-gold/30 hover:bg-surface-hover transition-all text-left group">
                  <div className="mt-0.5 p-1 rounded-md bg-background group-hover:bg-primary-gold/10 transition-colors">{suggestion.icon}</div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-text-main">{t(suggestion.titleKey)}</span>
                    <span className="text-xs text-text-muted leading-relaxed">{t(suggestion.textKey)}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-8 pb-32">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (<div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center flex-shrink-0 border border-surface-hover"><Bot size={18} className="text-primary-gold" /></div>)}
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === "user" ? "bg-primary-gold text-background font-medium" : "bg-surface border border-surface-hover text-text-main"}`}>{msg.content || "..."}</div>
                {msg.role === "user" && (<div className="w-8 h-8 rounded-full bg-primary-gold/20 flex items-center justify-center flex-shrink-0 border border-primary-gold/30"><User size={18} className="text-primary-gold" /></div>)}
              </motion.div>
            ))}
            {isLoading && messages[messages.length-1]?.role !== 'assistant' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 justify-start">
                <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center flex-shrink-0 border border-surface-hover"><Bot size={18} className="text-primary-gold" /></div>
                <div className="p-4 rounded-2xl bg-surface border border-surface-hover text-text-muted text-sm">Thinking...</div>
              </motion.div>
            )}
          </div>
        </div>
      )}
      <InputBar onSubmit={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}