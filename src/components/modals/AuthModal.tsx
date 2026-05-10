"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

export default function AuthModal() {
  const { authOpen, toggleAuth, t } = useAppStore();
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {authOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={toggleAuth} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-surface-hover rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
              
              <div className="flex items-center justify-between p-5 border-b border-surface-hover">
                <h2 className="text-xl font-bold text-primary-gold">{t('authTitle')}</h2>
                <button onClick={toggleAuth} className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors text-text-muted"><X size={20} /></button>
              </div>

              <div className="p-6 space-y-4">
                {/* Tabs Login / Signup */}
                <div className="flex bg-background rounded-lg p-1">
                  <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${isLogin ? 'bg-primary-gold text-black' : 'text-text-muted hover:bg-surface-hover'}`}>{t('authLogin')}</button>
                  <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${!isLogin ? 'bg-primary-gold text-black' : 'text-text-muted hover:bg-surface-hover'}`}>{t('authSignup')}</button>
                </div>

                <div className="space-y-3">
                  <input type="email" placeholder={t('authEmail')} className="w-full p-3 bg-background border border-surface-hover rounded-lg text-text-main focus:outline-none focus:border-primary-gold transition-colors text-sm" />
                  <input type="password" placeholder={t('authPass')} className="w-full p-3 bg-background border border-surface-hover rounded-lg text-text-main focus:outline-none focus:border-primary-gold transition-colors text-sm" />
                </div>

                <button className="w-full py-3 bg-primary-gold text-black font-bold rounded-lg hover:bg-primary-gold-hover transition-colors shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                  {isLogin ? t('authLogin') : t('authSignup')}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}