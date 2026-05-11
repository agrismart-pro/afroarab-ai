"use client";

import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import Image from "next/image";
import { 
  MessageSquarePlus, Settings, PanelLeftClose, PanelLeft, 
  Search, MoreHorizontal, MessageSquare, ChevronDown, 
  ChevronRight, PenLine, Pin, Trash2, Edit3, Sparkles, LogIn, Folder
} from "lucide-react";

const agents = [
  { id: "career", name: "Career Advisor", icon: <PenLine size={16} /> },
  { id: "lecture", name: "Lecture Writer", icon: <MessageSquare size={16} /> },
  { id: "curriculum", name: "Curriculum Guide", icon: <Search size={16} /> },
  { id: "project", name: "Project Scout", icon: <Sparkles size={16} /> },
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
    <aside className={`flex flex-col h-full bg-surface transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-[280px] p-3' : 'w-0 md:w-[68px] md:p-2'} overflow-hidden relative`}>
      
      <div className={`flex items-center justify-between mb-4 ${!sidebarOpen && 'md:justify-center md:flex-col md:gap-4'}`}>
        {sidebarOpen && (
          <div className="flex items-center gap-3 min-w-[180px]">
            {/* اللوجو كبر هنا */}
            <Image src="/logo.png" alt="AfroArab Logo" width={65} height={65} className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
          </div>
        )}
        <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted ml-auto">
          {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-1">
        {/* جميع النصوص ولاو font-normal بلا gras */}
        <button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-normal">
          <MessageSquarePlus size={18} />
          {sidebarOpen && <span>New chats</span>}
        </button>

        <button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-normal">
          <Search size={18} />
          {sidebarOpen && <span>Search chats</span>}
        </button>

        <button onClick={() => toggleSection('agents')} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-normal mt-2">
          <Sparkles size={18} className="text-accent" />
          {sidebarOpen && (
            <div className="flex-1 flex items-center justify-between">
              <span>Agents</span>
              {openSection === 'agents' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          )}
        </button>

        {sidebarOpen && openSection === 'agents' && (
          <div className="ml-4 space-y-0.5">
            {agents.map((agent) => (
              <button key={agent.id} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-normal">
                {agent.icon}
                <span>{agent.name}</span>
              </button>
            ))}
          </div>
        )}

        <button onClick={() => toggleSection('history')} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-normal mt-2">
          <Folder size={18} className="text-accent" />
          {sidebarOpen && (
            <div className="flex-1 flex items-center justify-between">
              <span>History</span>
              {openSection === 'history' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          )}
        </button>

        {sidebarOpen && openSection === 'history' && (
          <div className="ml-2 space-y-1">
            {historyFolders.map((folder) => (
              <div key={folder.id}>
                <button onClick={() => toggleFolder(folder.id)} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-normal">
                  {openFolder === folder.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  <span>{folder.name}</span>
                </button>
                {openFolder === folder.id && (
                  <div className="ml-4 space-y-0.5">
                    {folder.chats.map((chat) => (
                      <div key={chat.id} className="relative group flex items-center">
                        <button className="flex-1 text-left p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm truncate font-normal">{chat.title}</button>
                        <button onClick={() => setActiveChatMenu(activeChatMenu === chat.id ? null : chat.id)} className="p-1 rounded hover:bg-surface-hover opacity-0 group-hover:opacity-100 transition-opacity absolute right-0">
                          <MoreHorizontal size={16} className="text-text-muted" />
                        </button>
                        {activeChatMenu === chat.id && (
                          <div className="absolute right-0 top-8 w-32 bg-surface-hover border border-white/10 rounded-lg shadow-2xl z-50 py-1">
                            <button className="flex items-center gap-2 w-full p-2 text-sm text-text-main hover:bg-surface font-normal"><Pin size={14} /> Pin</button>
                            <button className="flex items-center gap-2 w-full p-2 text-sm text-text-main hover:bg-surface font-normal"><Edit3 size={14} /> Rename</button>
                            <button className="flex items-center gap-2 w-full p-2 text-sm text-red-400 hover:bg-surface font-normal"><Trash2 size={14} /> Delete</button>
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

      <div className="flex flex-col gap-1 mt-auto pt-2">
        <button onClick={toggleLogin} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-main text-sm font-normal">
          <LogIn size={18} />
          {sidebarOpen && <span>Login / Sign up</span>}
        </button>
        <button onClick={toggleSettings} className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-surface-hover transition-colors text-text-muted text-sm font-normal">
          <Settings size={18} />
          {sidebarOpen && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}