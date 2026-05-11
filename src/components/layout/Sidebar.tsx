"use client";

import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import Image from "next/image";
import { 
  MessageSquarePlus, Settings, Search, MoreHorizontal, 
  MessageSquare, ChevronDown, ChevronRight, PenLine, 
  Pin, Trash2, Edit3, Sparkles, LogIn, Folder, ChevronLeft
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const agents = [
  { id: "career", name: "Career Advisor", icon: <PenLine size={18} /> },
  { id: "lecture", name: "Lecture Writer", icon: <MessageSquare size={18} /> },
  { id: "curriculum", name: "Curriculum Guide", icon: <Search size={18} /> },
  { id: "project", name: "Project Scout", icon: <Sparkles size={18} /> },
];

const historyFolders = [
  { id: "today", name: "Today", chats: [{ id: 1, title: "Digital Learning Paths" }, { id: 2, title: "Career Guidance in AI" }] },
  { id: "yesterday", name: "Yesterday", chats: [{ id: 3, title: "Startup ideas for MENA" }, { id: 4, title: "Translating French to Darija" }] },
  { id: "last7", name: "Previous 7 Days", chats: [{ id: 5, title: "Economic Inclusion strategies" }] },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, toggleSettings, toggleLogin } = useAppStore();
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [openFolder, setOpenFolder] = useState<string | null>("today");
  const [activeChatMenu, setActiveChatMenu] = useState<number | null>(null);

  const toggleSection = (section: string) => setOpenSection(prev => prev === section ? null : section);
  const toggleFolder = (folderId: string) => setOpenFolder(prev => prev === folderId ? null : folderId);

  return (
    <aside className={`flex flex-col h-full bg-surface transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-[280px] p-3' : 'w-[68px] p-2 items-center'}`}>
      
      {/* ===== 1. الهيدر: اللوغو والسم ملتصقين ===== */}
      <div className={`flex items-center w-full mb-4 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
        
        <div className="flex items-center gap-1 cursor-pointer" onClick={toggleSidebar}>
          <Image src="/logo.png" alt="Logo" width={70} height={70} className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] flex-shrink-0" />
          
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="font-light text-accent tracking-tight lowercase whitespace-nowrap overflow-hidden"
                style={{ fontSize: '1.15rem' }} // حجم مناسب ومتوازن مع اللوغو
              >
                afroarab
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {sidebarOpen && (
          <button onClick={toggleSidebar} className="p-1 rounded-md hover:bg-surface-hover transition-colors text-text-muted flex-shrink-0 ml-1">
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {/* ===== 2. الأزرار الرئيسية (وحدة بلا خطوط فاصلة) ===== */}
      <div className={`flex-1 overflow-y-auto flex flex-col gap-1 w-full ${!sidebarOpen && 'items-center'}`}>
        
        <button className={`flex items-center rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-light ${sidebarOpen ? 'gap-2 w-full p-2' : 'justify-center p-2 w-full'}`}>
          <MessageSquarePlus size={18} className="flex-shrink-0" />
          {sidebarOpen && <span>New chats</span>}
        </button>

        <button className={`flex items-center rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-light ${sidebarOpen ? 'gap-2 w-full p-2' : 'justify-center p-2 w-full'}`}>
          <Search size={18} className="flex-shrink-0" />
          {sidebarOpen && <span>Search chats</span>}
        </button>

        {/* Agents */}
        <button onClick={() => toggleSection('agents')} className={`flex items-center rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-light mt-2 ${sidebarOpen ? 'gap-2 w-full p-2' : 'justify-center p-2 w-full'}`}>
          <Sparkles size={18} className="text-accent flex-shrink-0" />
          {sidebarOpen && (
            <div className="flex-1 flex items-center justify-between">
              <span>Agents</span>
              {openSection === 'agents' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          )}
        </button>

        {sidebarOpen && openSection === 'agents' && (
          <div className="ml-4 space-y-0.5 w-full">
            {agents.map((agent) => (
              <button key={agent.id} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-light">
                {agent.icon}
                <span>{agent.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* History مع زر المسح ديال الدوسييه كامل */}
        <button onClick={() => toggleSection('history')} className={`flex items-center rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-light mt-2 ${sidebarOpen ? 'gap-2 w-full p-2' : 'justify-center p-2 w-full'}`}>
          <Folder size={18} className="text-accent flex-shrink-0" />
          {sidebarOpen && (
            <div className="flex-1 flex items-center justify-between">
              <span>History</span>
              {openSection === 'history' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          )}
        </button>

        {sidebarOpen && openSection === 'history' && (
          <div className="ml-2 space-y-1 w-full">
            {historyFolders.map((folder) => (
              <div key={folder.id}>
                {/* هاد الديف فيه الدوسييه وزر المسح */}
                <div className="flex items-center justify-between group">
                  <button onClick={() => toggleFolder(folder.id)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-light">
                    {openFolder === folder.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    <span>{folder.name}</span>
                  </button>
                  {/* زر مسح الدوسييه كامل كيبان ملي كتحط الفأرة */}
                  <button className="p-1.5 rounded-md text-text-muted hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={14} />
                  </button>
                </div>
                
                {openFolder === folder.id && (
                  <div className="ml-4 space-y-0.5">
                    {folder.chats.map((chat) => (
                      <div key={chat.id} className="relative group/item flex items-center">
                        <button className="flex-1 text-left p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm truncate font-light">{chat.title}</button>
                        <button onClick={() => setActiveChatMenu(activeChatMenu === chat.id ? null : chat.id)} className="p-1 rounded hover:bg-surface-hover opacity-0 group-hover/item:opacity-100 transition-opacity absolute right-0">
                          <MoreHorizontal size={16} className="text-text-muted" />
                        </button>
                        {activeChatMenu === chat.id && (
                          <div className="absolute right-0 top-8 w-32 bg-surface-hover border border-white/10 rounded-lg shadow-2xl z-50 py-1">
                            <button className="flex items-center gap-2 w-full p-2 text-sm text-text-main hover:bg-surface font-light"><Pin size={14} /> Pin</button>
                            <button className="flex items-center gap-2 w-full p-2 text-sm text-text-main hover:bg-surface font-light"><Edit3 size={14} /> Rename</button>
                            <button className="flex items-center gap-2 w-full p-2 text-sm text-red-400 hover:bg-surface font-light"><Trash2 size={14} /> Delete</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===== 3. الفوتر: وحدة بلا خط فاصل ===== */}
      <div className={`flex flex-col gap-1 mt-auto w-full ${!sidebarOpen && 'items-center'}`}>
        <button onClick={toggleLogin} className={`flex items-center rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-light ${sidebarOpen ? 'gap-2 w-full p-2' : 'justify-center p-2 w-full'}`}>
          <LogIn size={18} className="flex-shrink-0" />
          {sidebarOpen && <span>Login / Sign up</span>}
        </button>
        <button onClick={toggleSettings} className={`flex items-center rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-light ${sidebarOpen ? 'gap-2 w-full p-2' : 'justify-center p-2 w-full'}`}>
          <Settings size={18} className="flex-shrink-0" />
          {sidebarOpen && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}