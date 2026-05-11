"use client";

import { useAppStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Globe, HelpCircle, LogOut, ChevronLeft, Camera, Shield, FileText, MessageSquare, Keyboard, Bug, Lock, Smartphone, Monitor } from "lucide-react";
import { useState } from "react";

const languages = [
  "English (United States)", "Arabic", "Français (France)", "Deutsch (Deutschland)",
  "हिन्दी (भारत)", "Indonesia (Indonesia)", "Italiano (Italia)", "日本語(日本)",
  "한국어(대한민국)", "Português (Brasil)", "Español (Latinoamérica)", "Español (España)"
];

export default function SettingsModal() {
  const { settingsOpen, toggleSettings, language, setLanguage } = useAppStore();
  const [activeView, setActiveView] = useState<string>("main");

  const mapLanguage = (lang: string) => {
    if(lang.includes("English")) return "en"; if(lang.includes("Arabic")) return "ar";
    if(lang.includes("Français")) return "fr"; if(lang.includes("Deutsch")) return "de";
    if(lang.includes("हिन्दी")) return "hi"; if(lang.includes("Indonesia")) return "id";
    if(lang.includes("Italiano")) return "it"; if(lang.includes("日本語")) return "ja";
    if(lang.includes("한국어")) return "ko"; if(lang.includes("Português")) return "pt";
    if(lang.includes("Latinoamérica")) return "es"; if(lang.includes("España")) return "es";
    return "en";
  };

  return (
    <AnimatePresence>
      {settingsOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { toggleSettings(); setActiveView("main"); }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-white/5 rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] overflow-hidden flex flex-col">
              
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                {activeView !== "main" ? (
                  <button onClick={() => setActiveView("main")} className="flex items-center gap-1 text-accent hover:text-accent-hover transition-colors font-normal">
                    <ChevronLeft size={20} /> Back
                  </button>
                ) : (
                  <h2 className="text-xl font-normal text-text-main">Settings</h2>
                )}
                <button onClick={() => { toggleSettings(); setActiveView("main"); }} className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors text-text-muted"><X size={20} /></button>
              </div>

              <div className="p-5 overflow-y-auto flex-1 text-text-muted">
                
                {activeView === "main" && (
                  <div className="space-y-2">
                    <button onClick={() => setActiveView("account")} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><User size={20} className="text-accent" /> Account</button>
                    <button onClick={() => setActiveView("security")} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><Shield size={20} className="text-accent" /> Security</button>
                    <button onClick={() => setActiveView("language")} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><Globe size={20} className="text-accent" /> Language</button>
                    <button onClick={() => setActiveView("help")} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><HelpCircle size={20} className="text-accent" /> Get help</button>
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-red-400 font-normal"><LogOut size={20} /> Log out</button>
                  </div>
                )}

                {/* ACCOUNT */}
                {activeView === "account" && (
                  <div className="space-y-6">
                    <div className="text-right"><button className="text-accent text-sm font-normal hover:underline">Edit profile</button></div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className="relative w-24 h-24 rounded-full bg-surface-hover flex items-center justify-center border-2 border-white/10 group">
                        <User size={40} className="text-text-muted" />
                        <div className="absolute bottom-0 right-0 bg-accent text-black p-1 rounded-full cursor-pointer"><Camera size={14} /></div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-text-muted font-normal">Display name</label>
                        <input type="text" defaultValue="El Moutiqui Abdellah" className="w-full p-2 mt-1 bg-background rounded-lg border border-white/5 text-text-main outline-none focus:border-accent/50 text-sm font-normal" />
                      </div>
                      <div>
                        <label className="text-xs text-text-muted font-normal">Username</label>
                        <input type="text" defaultValue="MirrorX" className="w-full p-2 mt-1 bg-background rounded-lg border border-white/5 text-text-main outline-none focus:border-accent/50 text-sm font-normal" />
                      </div>
                    </div>

                    <div className="flex gap-3 justify-end">
                      <button className="px-4 py-2 rounded-lg border border-white/5 hover:bg-surface-hover transition-colors text-sm font-normal">Cancel</button>
                      <button className="px-4 py-2 rounded-lg bg-accent text-black hover:bg-accent-hover transition-colors text-sm font-normal">Save</button>
                    </div>
                  </div>
                )}

                {/* SECURITY */}
                {activeView === "security" && (
                  <div className="space-y-6">
                    {/* Password Section */}
                    <div className="space-y-3">
                      <h3 className="text-text-main font-normal">Password</h3>
                      <button className="w-full text-left p-3 rounded-xl bg-background border border-white/5 text-sm font-normal text-accent hover:bg-surface-hover transition-colors">Add password</button>
                    </div>

                    {/* MFA Section */}
                    <div className="space-y-3">
                      <h3 className="text-text-main font-normal">Multi-factor authentication (MFA)</h3>
                      
                      <div className="p-3 rounded-xl bg-background border border-white/5 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2"><Smartphone size={16} className="text-accent" /> <span className="text-sm font-normal">Authenticator app</span></div>
                          <button className="text-accent text-sm font-normal hover:underline">Add</button>
                        </div>
                        <p className="text-xs text-text-muted font-normal">Use one-time codes from an authenticator app.</p>

                        <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2"><MessageSquare size={16} className="text-accent" /> <span className="text-sm font-normal">Text message</span></div>
                          <button className="text-accent text-sm font-normal hover:underline">Add</button>
                        </div>
                        <p className="text-xs text-text-muted font-normal">Get 6-digit verification codes by SMS or WhatsApp based on your country code.</p>

                        <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2"><Monitor size={16} className="text-accent" /> <span className="text-sm font-normal">Trusted Devices</span></div>
                          <button className="text-accent text-sm font-normal hover:underline">Manage</button>
                        </div>
                        <p className="text-xs text-text-muted font-normal">When you sign in on another device, it will be added here and can automatically receive device prompts for signing in.</p>
                      </div>
                    </div>

                    {/* Log out & Delete Section */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-background border border-white/5">
                        <span className="text-sm font-normal">Log out of this device</span>
                        <button className="text-white text-sm font-normal hover:underline">Log out</button>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-background border border-white/5">
                        <span className="text-sm font-normal">Log out of all devices</span>
                        <button className="text-red-400 text-sm font-normal hover:underline">Log out all</button>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-background border border-white/5">
                        <span className="text-sm font-normal">Delete account</span>
                        <button className="text-red-400 text-sm font-normal hover:underline">Delete</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* LANGUAGE */}
                {activeView === "language" && (
                  <div className="space-y-1">
                    {languages.map((lang) => (
                      <button key={lang} onClick={() => setLanguage(mapLanguage(lang) as any)} className={`flex items-center justify-between w-full p-3 rounded-xl transition-colors text-sm font-normal ${language === mapLanguage(lang) ? "bg-accent/10 text-accent" : "text-text-muted hover:bg-surface-hover"}`}>
                        <span>{lang}</span>
                        {language === mapLanguage(lang) && <span className="w-2 h-2 bg-accent rounded-full"></span>}
                      </button>
                    ))}
                  </div>
                )}

                {/* GET HELP */}
                {activeView === "help" && (
                  <div className="space-y-2">
                    <div className="mb-4">
                      <h3 className="text-lg font-normal text-text-main">Help center</h3>
                      <p className="text-sm font-normal">How can we help</p>
                    </div>
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><HelpCircle size={18} className="text-accent" /> Contact us</button>
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><Keyboard size={18} className="text-accent" /> Keyboard shortcuts</button>
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><FileText size={18} className="text-accent" /> Terms of Service</button>
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><Lock size={18} className="text-accent" /> Privacy Policy</button>
                    <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-surface-hover transition-colors text-text-main font-normal"><Bug size={18} className="text-accent" /> Report a bug</button>
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}