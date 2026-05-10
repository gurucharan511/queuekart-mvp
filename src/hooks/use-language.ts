'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Language = 'en' | 'ta';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'app.name': 'QueueKart',
    'app.tagline': 'Smart Order Management',
    'login.title': 'Welcome back',
    'login.phone': 'Phone Number',
    'login.send_otp': 'Send OTP',
    'login.enter_otp': 'Enter OTP',
    'login.verify': 'Verify',
    'login.resend': 'Resend OTP in',
    'common.english': 'English',
    'common.tamil': 'தமிழ்',
  },
  ta: {
    'app.name': 'QueueKart',
    'app.tagline': 'புத்திசாலித்தனமான வரிசை மேலாண்மை',
    'login.title': 'மீண்டும் வருக',
    'login.phone': 'தொலைபேசி எண்',
    'login.send_otp': 'OTP ஐ அனுப்பு',
    'login.enter_otp': 'OTP ஐ உள்ளிடவும்',
    'login.verify': 'சரிபார்க்கவும்',
    'login.resend': 'மீண்டும் அனுப்ப',
    'common.english': 'English',
    'common.tamil': 'தமிழ்',
  }
};

export const useLanguage = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      t: (key) => translations[get().language][key] || key,
    }),
    {
      name: 'language-storage',
    }
  )
);
