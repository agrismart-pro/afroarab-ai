"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail } from "lucide-react";

export default function LoginModal() {
  const { loginOpen, toggleLogin } = useAppStore();

  return (
    <AnimatePresence>
      {loginOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={toggleLogin} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-white/5 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
              
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <h2 className="text-xl font-bold text-text-main">Login / Sign up</h2>
                <button onClick={toggleLogin} className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors text-text-muted"><X size={20} /></button>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-center mb-4">
                  <img src="/logo.png" alt="Logo" className="w-16 h-16 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
                </div>

                <p className="text-center text-text-muted text-sm">Welcome to AfroArab. Log in to save your chats and access Pro models.</p>

                <button className="w-full flex items-center justify-center gap-3 p-3 rounded-xl bg-accent text-black font-semibold hover:bg-accent-hover transition-colors">
                  <Mail size={20} />
                  Continue with Gmail
                </button>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-3 text-text-muted text-xs">OR</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                <input type="email" placeholder="Email address" className="w-full p-3 rounded-xl bg-background border border-white/5 text-text-main focus:border-accent/50 outline-none text-sm" />
                <input type="password" placeholder="Password" className="w-full p-3 rounded-xl bg-background border border-white/5 text-text-main focus:border-accent/50 outline-none text-sm" />

                <button className="w-full p-3 rounded-xl bg-surface-hover text-text-main font-medium hover:bg-white/10 transition-colors border border-white/5">
                  Log in
                </button>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}