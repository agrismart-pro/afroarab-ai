"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function HelpModal() {
  const { helpOpen, toggleHelp, t } = useAppStore();

  return (
    <AnimatePresence>
      {helpOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={toggleHelp} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-surface-hover rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col">
              
              <div className="flex items-center justify-between p-5 border-b border-surface-hover">
                <h2 className="text-xl font-bold text-primary-gold">{t('helpTitle')}</h2>
                <button onClick={toggleHelp} className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors text-text-muted"><X size={20} /></button>
              </div>

              <div className="p-6 space-y-4">
                <div className="p-4 bg-background rounded-lg border border-surface-hover">
                  <h3 className="font-semibold text-text-main mb-1">{t('helpQ1')}</h3>
                  <p className="text-sm text-text-muted">{t('helpA1')}</p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-surface-hover">
                  <h3 className="font-semibold text-text-main mb-1">{t('helpQ2')}</h3>
                  <p className="text-sm text-text-muted">{t('helpA2')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}