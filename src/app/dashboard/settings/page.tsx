'use client';

import { Store, Clock, MapPin, Bell, Globe, Shield, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';

export default function SettingsPage() {
  const { logout } = useAuth();
  const { language, setLanguage } = useLanguage();

  return (
    <div className="space-y-6 pb-24">
      <header>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Store Settings</h2>
        <p className="text-sm font-bold text-slate-500">Configuration & Preferences</p>
      </header>

      {/* Store Info */}
      <section className="glass-card p-6 rounded-[2.5rem] space-y-4">
        <div className="flex items-center gap-4 p-2">
          <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center text-brand">
            <Store className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900 dark:text-white">Vani Stores</h3>
            <p className="text-xs font-bold text-slate-500">Main Branch - Madurai</p>
          </div>
          <button className="text-xs font-black text-brand uppercase">Edit</button>
        </div>

        <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

        <div className="space-y-3 px-2">
           <div className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-400">
              <Clock className="w-4 h-4" /> 09:00 AM - 10:00 PM
           </div>
           <div className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-400">
              <MapPin className="w-4 h-4" /> Anna Nagar, Madurai
           </div>
        </div>
      </section>

      {/* Configuration Groups */}
      <div className="space-y-3">
        <div className="glass-card p-4 rounded-3xl flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                 <Globe className="w-5 h-5" />
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-white text-sm">Language</p>
                 <p className="text-[10px] font-bold text-slate-500 uppercase">{language === 'en' ? 'English' : 'Tamil'}</p>
              </div>
           </div>
           <button
             onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
             className="text-xs font-black text-brand uppercase"
           >
             Switch
           </button>
        </div>

        <div className="glass-card p-4 rounded-3xl flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                 <Bell className="w-5 h-5" />
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-white text-sm">Notifications</p>
                 <p className="text-[10px] font-bold text-slate-500 uppercase">Enabled</p>
              </div>
           </div>
           <div className="w-10 h-6 bg-brand rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
           </div>
        </div>

        <div className="glass-card p-4 rounded-3xl flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500">
                 <Shield className="w-5 h-5" />
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-white text-sm">Security</p>
                 <p className="text-[10px] font-bold text-slate-500 uppercase">2FA Active</p>
              </div>
           </div>
           <button className="text-xs font-black text-slate-400 uppercase">Manage</button>
        </div>
      </div>

      <button
        onClick={() => {
          logout();
          window.location.href = '/login';
        }}
        className="w-full py-5 glass-card border-red-500/20 text-red-500 rounded-3xl font-black flex items-center justify-center gap-3 active:scale-95 transition-all mt-10"
      >
        <LogOut className="w-5 h-5" />
        LOGOUT STORE
      </button>

      <div className="text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">QueueKart PWA v1.0.42</p>
      </div>
    </div>
  );
}
