'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Plus,
  Camera,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'online' | 'offline'>('online');

  if (user?.role === 'manager') {
    return (
      <div className="space-y-8">
        {/* Today's Snapshot */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">Today's Snapshot</h2>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">April 5, 2026</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 rounded-3xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-brand/10 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-brand" />
                </div>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400">Total Orders</span>
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">42</p>
              <p className="text-[10px] font-bold text-green-500 mt-1">↑ 12% from yesterday</p>
            </div>
            <div className="glass-card p-4 rounded-3xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-amber-500/10 rounded-xl">
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400">In Queue</span>
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">18</p>
              <p className="text-[10px] font-bold text-amber-500 mt-1">6 pending review</p>
            </div>
            <div className="glass-card p-4 rounded-3xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-500/10 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400">ETA Accuracy</span>
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">94%</p>
              <p className="text-[10px] font-bold text-green-500 mt-1">On track</p>
            </div>
            <div className="glass-card p-4 rounded-3xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-500/10 rounded-xl">
                  <Users className="w-5 h-5 text-blue-500" />
                </div>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400">Staff Active</span>
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">5</p>
              <p className="text-[10px] font-bold text-slate-500 mt-1">Full team</p>
            </div>
          </div>
        </section>

        {/* Live Queue Panels */}
        <section className="space-y-4">
          <div className="flex bg-slate-200/50 dark:bg-slate-800/50 p-1.5 rounded-2xl">
            <button
              onClick={() => setActiveTab('online')}
              className={cn(
                "flex-1 py-3 rounded-xl text-sm font-bold transition-all",
                activeTab === 'online'
                  ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white"
                  : "text-slate-500"
              )}
            >
              Online Queue
            </button>
            <button
              onClick={() => setActiveTab('offline')}
              className={cn(
                "flex-1 py-3 rounded-xl text-sm font-bold transition-all",
                activeTab === 'offline'
                  ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white"
                  : "text-slate-500"
              )}
            >
              Offline Queue
            </button>
          </div>

          <div className="space-y-4">
            {/* Mock Order Cards */}
            {[1, 2, 3].map((i) => (
              <Link href={`/dashboard/orders/OK12${i}`} key={i} className="block">
                <div className="glass-card p-4 rounded-3xl border-l-4 border-l-amber-500 flex items-center justify-between active:scale-[0.98] transition-transform">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">Rajesh Kumar</span>
                      <span className="text-[10px] font-black px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded uppercase">#OK12{i}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                      <span>8 items</span>
                      <span>•</span>
                      <span className="text-amber-600">Pending Review</span>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-black text-lg">
                      <Clock className="w-4 h-4 text-slate-400" />
                      25m
                    </div>
                    <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center text-[10px] font-bold text-brand ml-auto">
                      MK
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Action FAB */}
        <div className="fixed bottom-28 right-6 flex flex-col gap-4">
          <Link href="/dashboard/capture">
            <button className="w-14 h-14 bg-brand hover:bg-brand-light text-white rounded-2xl shadow-xl shadow-brand/30 flex items-center justify-center transition-all active:scale-95 group">
              <Camera className="w-7 h-7" />
            </button>
          </Link>
          <button className="w-14 h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl shadow-xl flex items-center justify-center transition-all active:scale-95">
            <Plus className="w-7 h-7" />
          </button>
        </div>
      </div>
    );
  }

  // Employee View
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Hello, John!</h2>
        <div className="flex gap-4 mt-4">
          <div className="flex-1 bg-brand p-4 rounded-3xl text-white shadow-lg shadow-brand/20">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Active Tasks</p>
            <p className="text-3xl font-black">4</p>
          </div>
          <div className="flex-1 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Done Today</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white">12</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">My Task Queue</h3>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="glass-card p-5 rounded-3xl space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">Customer #{100+i}</h4>
                  <p className="text-sm font-bold text-slate-500">12 items • Order #OK22{i}</p>
                </div>
                <div className="px-3 py-1 bg-brand/10 text-brand rounded-full text-xs font-black">
                  ETA 15m
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-brand text-white rounded-xl font-bold text-sm shadow-lg shadow-brand/20 active:scale-95 transition-all">
                  Start Packing
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
