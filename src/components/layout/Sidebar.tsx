"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { MessageSquare, Plus, Settings, PanelLeftClose, PanelLeft, LogIn, HelpCircle } from "lucide-react";

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, toggleSettings, toggleAuth, toggleHelp, t } = useAppStore();

  return (
    <motion.aside initial={false} animate={{ width: sidebarOpen ? 260 : 68 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="h-screen bg-surface flex flex-col border-r border-surface-hover relative">
      <div className="flex items-center justify-between p-3">
        {sidebarOpen && (
          <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-surface-hover transition-colors text-primary-gold">
            <Plus size={20} />
            <span className="text-sm font-semibold">{t('newChat')}</span>
          </button>
        )}
        <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted">
          {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-1 space-y-1">
        <div className={`flex items-center gap-3 p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer text-text-muted ${!sidebarOpen ? 'justify-center' : ''}`}>
          <MessageSquare size={18} className="text-primary-gold" />
          {sidebarOpen && <span className="text-sm truncate">AfroArab AI Chat</span>}
        </div>
      </div>

      <div className="p-3 border-t border-surface-hover space-y-1">
        <div onClick={toggleAuth} className={`flex items-center gap-3 p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer text-text-muted ${!sidebarOpen ? 'justify-center' : ''}`}>
          <LogIn size={18} />
          {sidebarOpen && <span className="text-sm">{t('login')}</span>}
        </div>
        <div onClick={toggleHelp} className={`flex items-center gap-3 p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer text-text-muted ${!sidebarOpen ? 'justify-center' : ''}`}>
          <HelpCircle size={18} />
          {sidebarOpen && <span className="text-sm">{t('help')}</span>}
        </div>
        <div onClick={toggleSettings} className={`flex items-center gap-3 p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer text-text-muted ${!sidebarOpen ? 'justify-center' : ''}`}>
          <Settings size={18} />
          {sidebarOpen && <span className="text-sm">{t('settings')}</span>}
        </div>
      </div>
    </motion.aside>
  );
}