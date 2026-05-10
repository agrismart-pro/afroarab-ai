import { create } from 'zustand';
import { translations } from '@/lib/translations';

export type Language = 'en' | 'ar' | 'fr' | 'es' | 'pt' | 'de' | 'nl' | 'zh' | 'ja' | 'ko' | 'fil' | 'id';
export type Direction = 'ltr' | 'rtl';

interface AppState {
  messages: { role: "user" | "assistant"; content: string }[];
  addMessage: (role: "user" | "assistant", content: string) => void;
  updateLastMessage: (content: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  language: Language;
  direction: Direction;
  sidebarOpen: boolean;
  settingsOpen: boolean;
  authOpen: boolean;
  helpOpen: boolean;
  setLanguage: (lang: Language) => void;
  toggleSidebar: () => void;
  toggleSettings: () => void;
  toggleAuth: () => void;
  toggleHelp: () => void;
  t: (key: string) => string;
}

const rtlLanguages: Language[] = ['ar'];

export const useAppStore = create<AppState>((set, get) => ({
  language: 'en',
  direction: 'ltr',
  sidebarOpen: true,
  settingsOpen: false,
  authOpen: false,
  helpOpen: false,
  messages: [],
  isLoading: false,

  setLanguage: (lang: Language) => {
    const dir = rtlLanguages.includes(lang) ? 'rtl' : 'ltr';
    set({ language: lang, direction: dir });
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleSettings: () => set((state) => ({ settingsOpen: !state.settingsOpen })),
  toggleAuth: () => set((state) => ({ authOpen: !state.authOpen })),
  toggleHelp: () => set((state) => ({ helpOpen: !state.helpOpen })),
  
  addMessage: (role, content) => set((state) => ({ 
    messages: [...state.messages, { role, content }] 
  })),
  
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
    return dict[key as keyof typeof dict] || key;
  }
}));