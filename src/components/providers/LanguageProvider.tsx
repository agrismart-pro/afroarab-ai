"use client"; // هادشي ضروري حيت غادي نستعملو useEffect

import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { language, direction } = useAppStore();

  useEffect(() => {
    // كنعطيو للـ HTML الديريكسيون واللغة اللي اختارهم المستخدم
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    
    // كنزيدو كلاص عالمية باش تبان الفرق فالـ Tailwind يلا بغينا
    if (direction === 'rtl') {
      document.documentElement.classList.add('rtl');
    } else {
      document.documentElement.classList.remove('rtl');
    }
  }, [language, direction]);

  return <>{children}</>;
}