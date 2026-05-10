'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export function SplashScreen() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-brand text-white">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center w-24 h-24 bg-white rounded-3xl mb-6 shadow-2xl"
      >
        <ShoppingCart className="w-12 h-12 text-brand" />
      </motion.div>
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-4xl font-bold tracking-tight"
      >
        {t('app.name')}
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-white/80 mt-2 font-medium"
      >
        {t('app.tagline')}
      </motion.p>
    </div>
  );
}
