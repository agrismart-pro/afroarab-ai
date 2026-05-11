import { create } from 'zustand';
import { translations, Language } from '@/lib/translations';

interface AppState {
  messages: { role: "user" | "assistant"; content: string }[];
  addMessage: (role: "user" | "assistant", content: string) => void;
  updateLastMessage: (content: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  language: Language;
  direction: 'ltr' | 'rtl';
  sidebarOpen: boolean;
  settingsOpen: boolean;
  loginOpen: boolean;
  setLanguage: (lang: Language) => void;
  toggleSidebar: () => void;
  toggleSettings: () => void;
  toggleLogin: () => void;
  t: (key: string) => string;
}

const rtlLanguages: Language[] = ['ar'];

export const useAppStore = create<AppState>((set, get) => ({
  language: 'en',
  direction: 'ltr',
  sidebarOpen: true,
  settingsOpen: false,
  loginOpen: false,
  messages: [],
  isLoading: false,

  setLanguage: (lang: Language) => {
    const dir = rtlLanguages.includes(lang) ? 'rtl' : 'ltr';
    set({ language: lang, direction: dir });
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleSettings: () => set((state) => ({ settingsOpen: !state.settingsOpen })),
  toggleLogin: () => set((state) => ({ loginOpen: !state.loginOpen })),
  
  addMessage: (role, content) => set((state) => ({ messages: [...state.messages, { role, content }] })),
  
  updateLastMessage: (content) => set((state) => {
    const updatedMessages = [...state.messages];
    if (updatedMessages.length > 0) {
      updatedMessages[updatedMessages.length - 1] = { role: "assistant", content };
    }
    return { messages: updatedMessages };
  }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  t: (key: string) => {
    const lang = get().language;
    const dict = translations[lang] || translations.en;
    return dict[key] || key;
  }
}));