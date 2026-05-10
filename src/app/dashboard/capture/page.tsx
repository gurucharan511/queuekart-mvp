'use client';

import { useState, useRef } from 'react';
import {
  Camera,
  ArrowLeft,
  RefreshCcw,
  Check,
  Loader2,
  Scan
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function CaptureOrderPage() {
  const [captured, setCaptured] = useState(false);
  const [processing, setProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleCapture = () => {
    setCaptured(true);
    setProcessing(true);
    // Simulate OCR processing
    setTimeout(() => {
      setProcessing(false);
    }, 2000);
  };

  const reset = () => {
    setCaptured(false);
    setProcessing(false);
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Top Controls */}
      <div className="p-6 flex items-center justify-between relative z-10">
        <Link href="/dashboard" className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h2 className="text-white font-bold">Capture Slip</h2>
        <div className="w-12" />
      </div>

      {/* Viewport */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {!captured ? (
          <>
            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
               <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                  <Camera className="w-16 h-16 opacity-20" />
                  <p className="text-sm font-medium">Align slip within the frame</p>
               </div>
            </div>
            {/* Viewfinder Frame */}
            <div className="relative w-4/5 aspect-[3/4] border-2 border-white/30 rounded-3xl">
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-brand rounded-tl-xl" />
              <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-brand rounded-tr-xl" />
              <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-brand rounded-bl-xl" />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-brand rounded-br-xl" />

              <motion.div
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-0.5 bg-brand/50 shadow-[0_0_15px_rgba(0,128,128,0.5)]"
              />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
            {processing ? (
              <div className="flex flex-col items-center gap-4 text-white">
                <div className="relative">
                  <Scan className="w-20 h-20 text-brand animate-pulse" />
                  <Loader2 className="w-8 h-8 text-white animate-spin absolute -bottom-2 -right-2" />
                </div>
                <p className="font-bold text-lg tracking-wide">Reading items...</p>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1.5 h-1.5 bg-brand rounded-full"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="w-full max-w-sm px-6 space-y-6">
                <div className="glass-card p-6 rounded-[2rem] bg-white/10 border-white/20 text-white text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/20">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Scan Complete</h3>
                  <p className="text-white/60 text-sm">6 items extracted from slip</p>
                </div>

                <Link href="/dashboard/orders/OK-NEW" className="block">
                  <button className="w-full py-5 bg-brand text-white rounded-3xl font-bold text-lg shadow-xl shadow-brand/20 active:scale-95 transition-all">
                    Review Items
                  </button>
                </Link>

                <button onClick={reset} className="w-full py-4 text-white/60 font-bold text-sm flex items-center justify-center gap-2">
                  <RefreshCcw className="w-4 h-4" />
                  Retake Photo
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Shutter */}
      <div className="h-40 bg-black flex items-center justify-center">
        {!captured && (
          <button
            onClick={handleCapture}
            className="w-20 h-20 rounded-full border-4 border-white p-1 transition-transform active:scale-90"
          >
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
               <div className="w-12 h-12 border-2 border-black/10 rounded-full" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
