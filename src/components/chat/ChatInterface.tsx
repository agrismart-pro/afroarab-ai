"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { Brain } from "lucide-react";
import InputBar from "./InputBar";

export default function ChatInterface() {
  const { messages, addMessage, updateLastMessage, isLoading, setIsLoading, sidebarOpen } = useAppStore();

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
      updateLastMessage("Sorry, an error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full w-full relative overflow-hidden">
      
      {/* كلمة afroarab كاملة minuscule فالفوق ليفول ملي كتسد القائمة */}
      {!sidebarOpen && (
        <div className="absolute top-5 left-5 z-20">
          <h1 className="text-2xl font-normal text-accent tracking-tight lowercase">afroarab</h1>
        </div>
      )}

      {messages.length === 0 ? (
        
        /* الواجهة الخاوية والأنيميشن السحري */
        <div className={`flex-1 flex flex-col items-center transition-all duration-500 ease-in-out ${sidebarOpen ? 'justify-end pb-10' : 'justify-center pt-10'}`}>
          
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="flex flex-col items-center mb-[80px]">
            {/* اللوجو كبر فالواجهة */}
            <img src="/logo.png" alt="Logo" className="w-[120px] h-[120px] drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] mx-auto" />
            {/* النص اللي طلبتي بالضبط */}
            <p className="text-text-muted text-lg mt-1 font-normal">Hello, how can i help you today?</p>
          </motion.div>

          {/* خانة السؤال اللي كتتحرك تلقائيا */}
          <div className="w-full max-w-3xl px-4">
            <InputBar onSubmit={handleSendMessage} isLoading={isLoading} />
          </div>
        </div>

      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-8">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className={`flex gap-2 md:gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[90%] md:max-w-[80%] p-3 md:p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap font-normal ${msg.role === "user" ? "bg-accent text-black" : "bg-surface border border-surface-hover text-text-main"}`}>
                  {msg.content || "..."}
                </div>
              </motion.div>
            ))}
            
            {isLoading && messages[messages.length-1]?.content === '' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 md:gap-4 justify-start items-center">
                <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center flex-shrink-0 border border-surface-hover">
                  <Brain size={18} className="text-accent animate-pulse" />
                </div>
                <div className="flex items-center gap-2 p-4 rounded-2xl bg-surface border border-surface-hover text-text-muted text-sm font-normal">
                  Thinking
                  <div className="thinking-dots"><span></span><span></span><span></span></div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {messages.length > 0 && (
        <div className="p-4 mt-auto bg-gradient-to-t from-background via-background/95 to-transparent">
          <div className="max-w-3xl mx-auto w-full">
            <InputBar onSubmit={handleSendMessage} isLoading={isLoading} />
          </div>
        </div>
      )}
    </div>
  );
}