"use client";

import { useAppStore, Language } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, LogIn } from "lucide-react";

const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "fr", name: "French", nativeName: "Français" },
];

export default function SettingsModal() {
  const { settingsOpen, toggleSettings, language, setLanguage, t } = useAppStore();

  return (
    <AnimatePresence>
      {settingsOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={toggleSettings} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />

          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-surface-hover rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
              
              <div className="flex items-center justify-between p-5 border-b border-surface-hover">
                <h2 className="text-xl font-bold text-primary-gold">{t('settings')}</h2>
                <button onClick={toggleSettings} className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors text-text-muted"><X size={20} /></button>
              </div>

              <div className="p-5 overflow-y-auto space-y-6">
                
                {/* قسم الحساب */}
                <div>
                  <h3 className="text-sm font-semibold text-text-muted mb-4 uppercase tracking-wider">{t('login')}</h3>
                  <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-primary-gold text-primary-gold hover:bg-primary-gold/10 transition-colors font-semibold">
                    <LogIn size={18} />
                    <span>{t('login')}</span>
                  </button>
                </div>

                {/* قسم اللغات */}
                <div>
                  <h3 className="text-sm font-semibold text-text-muted mb-4 uppercase tracking-wider">{t('language')}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {languages.map((lang) => (
                      <button key={lang.code} onClick={() => setLanguage(lang.code)} className={`relative flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${ language === lang.code ? "bg-primary-gold/10 border-primary-gold text-primary-gold" : "bg-background border-surface-hover text-text-muted hover:border-text-muted" }`}>
                        <span className="text-sm font-semibold">{lang.nativeName}</span>
                        <span className="text-[10px] opacity-70">{lang.name}</span>
                        {language === lang.code && <Check size={14} className="absolute top-2 right-2 text-primary-gold" />}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}