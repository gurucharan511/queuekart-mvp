'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/use-language';
import { useAuth, UserRole } from '@/hooks/use-auth';
import { SplashScreen } from '@/components/splash-screen';
import { Languages, ArrowRight, ShieldCheck, User, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const [showSplash, setShowSplash] = useState(true);
  const { language, setLanguage, t } = useLanguage();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('manager');

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStep('otp');
    setLoading(false);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    login(selectedRole);
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" />}
      </AnimatePresence>

      <div className="absolute top-6 right-6 z-10">
        <button
          onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
          className="flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95"
        >
          <Languages className="w-4 h-4 text-brand" />
          {language === 'en' ? 'தமிழ்' : 'English'}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-8 rounded-[3rem] relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-brand/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-2 text-slate-900 dark:text-white tracking-tight">
              {t('login.title')}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 font-bold text-sm uppercase tracking-widest">
              {t('app.tagline')}
            </p>

            {/* Role Selector */}
            {step === 'phone' && (
              <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-2xl mb-8">
                <button
                  type="button"
                  onClick={() => setSelectedRole('manager')}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2",
                    selectedRole === 'manager'
                      ? "bg-white dark:bg-slate-700 shadow-md text-brand"
                      : "text-slate-400"
                  )}
                >
                  <Shield className="w-4 h-4" /> Manager
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('employee')}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2",
                    selectedRole === 'employee'
                      ? "bg-white dark:bg-slate-700 shadow-md text-brand"
                      : "text-slate-400"
                  )}
                >
                  <User className="w-4 h-4" /> Employee
                </button>
              </div>
            )}

            <form onSubmit={step === 'phone' ? handleSendOtp : handleVerify} className="space-y-6">
              <AnimatePresence mode="wait">
                {step === 'phone' ? (
                  <motion.div
                    key="phone-input"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                        {t('login.phone')}
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                          <span className="text-slate-400 font-black">+91</span>
                        </div>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          className="w-full pl-16 pr-6 py-5 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-brand/20 rounded-[2rem] outline-none transition-all font-black text-lg tracking-wider"
                          required
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-brand hover:bg-brand-light text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-brand/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          {t('login.send_otp')}
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="otp-input"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                        {t('login.enter_otp')}
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                          <ShieldCheck className="w-5 h-5 text-slate-400" />
                        </div>
                        <input
                          type="text"
                          maxLength={6}
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          placeholder="000000"
                          className="w-full pl-12 pr-6 py-5 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-brand/20 rounded-[2rem] outline-none transition-all font-black text-3xl tracking-[0.4em] text-center"
                          required
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-brand hover:bg-brand-light text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-brand/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          {t('login.verify')}
                          <ShieldCheck className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        <p className="text-center mt-10 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
          Powered by QueueKart v1.0
        </p>
      </motion.div>
    </div>
  );
}
