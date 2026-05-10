'use client';

import { BarChart3, TrendingUp, Clock, CheckCircle2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 pb-10">
      <header>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Store Analytics</h2>
        <p className="text-sm font-bold text-slate-500">Performance for April 2026</p>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4">
        <div className="glass-card p-6 rounded-[2.5rem]">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-brand/10 rounded-2xl">
              <TrendingUp className="w-6 h-6 text-brand" />
            </div>
            <div className="flex items-center gap-1 text-green-500 font-bold text-sm">
              <ArrowUpRight className="w-4 h-4" />
              12%
            </div>
          </div>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total Orders</p>
          <p className="text-4xl font-black text-slate-900 dark:text-white">1,284</p>
          <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-brand w-[70%]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-5 rounded-3xl">
             <Clock className="w-5 h-5 text-amber-500 mb-2" />
             <p className="text-[10px] font-bold text-slate-500 uppercase">Avg Packing</p>
             <p className="text-2xl font-black text-slate-900 dark:text-white">14m</p>
             <p className="text-[10px] font-bold text-red-500">-2m slower</p>
          </div>
          <div className="glass-card p-5 rounded-3xl">
             <CheckCircle2 className="w-5 h-5 text-green-500 mb-2" />
             <p className="text-[10px] font-bold text-slate-500 uppercase">ETA Accuracy</p>
             <p className="text-2xl font-black text-slate-900 dark:text-white">92%</p>
             <p className="text-[10px] font-bold text-green-500">+4% better</p>
          </div>
        </div>
      </div>

      {/* Placeholder Charts */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Order Volume Trend</h3>
        <div className="glass-card h-64 rounded-[2.5rem] flex items-end justify-between p-6 gap-2">
          {[40, 60, 45, 90, 65, 80, 50, 75, 40, 85, 100, 70].map((h, i) => (
            <div key={i} className="flex-1 bg-brand/20 rounded-t-lg relative group">
              <div
                className="absolute bottom-0 left-0 right-0 bg-brand rounded-t-lg transition-all group-hover:bg-brand-light"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Peak Hours Heatmap</h3>
        <div className="glass-card p-6 rounded-[2.5rem]">
           <div className="grid grid-cols-6 gap-2">
             {Array.from({ length: 24 }).map((_, i) => (
               <div
                 key={i}
                 className={cn(
                   "aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold",
                   i > 9 && i < 14 ? "bg-brand text-white" :
                   i > 17 && i < 21 ? "bg-brand/60 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                 )}
               >
                 {i}h
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}
