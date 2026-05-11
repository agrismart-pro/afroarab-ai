"use client";

import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { language, direction } = useAppStore();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    if (direction === 'rtl') {
      document.documentElement.classList.add('rtl');
    } else {
      document.documentElement.classList.remove('rtl');
    }
  }, [language, direction]);

  return <>{children}</>;
}