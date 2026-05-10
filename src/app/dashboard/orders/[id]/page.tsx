'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  ArrowLeft,
  Phone,
  MapPin,
  Clock,
  User,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  MessageSquare
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useParams } from 'next/navigation';

export default function OrderDetailPage() {
  const { user } = useAuth();
  const params = useParams();
  const [status, setStatus] = useState('PENDING_REVIEW');
  const [items, setItems] = useState([
    { id: 1, name: 'Ponni Rice', qty: '5kg', available: true },
    { id: 2, name: 'Aavin Milk', qty: '2 pkts', available: true },
    { id: 3, name: 'Gold Winner Oil', qty: '1L', available: true },
    { id: 4, name: 'Toor Dal', qty: '1kg', available: false },
  ]);

  const toggleAvailability = (id: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };

  return (
    <div className="pb-32">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft className="w-6 h-6 text-slate-600 dark:text-slate-400" />
        </Link>
        <div className="text-center">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">Order #{params.id}</h2>
          <div className="flex items-center gap-1 text-slate-900 dark:text-white font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Pending Review
          </div>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Customer Info Card */}
      <section className="glass-card p-5 rounded-3xl mb-6 flex items-start gap-4">
        <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand font-black text-xl">
          RK
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-none mb-1">Rajesh Kumar</h3>
          <p className="text-slate-500 font-bold text-xs mb-3 flex items-center gap-1">
            <Phone className="w-3 h-3" /> +91 98400 12345
          </p>
          <div className="flex items-start gap-1 text-slate-600 dark:text-slate-400 text-xs font-medium">
            <MapPin className="w-3 h-3 mt-0.5 shrink-0" />
            No. 42, Anna Nagar Main Road, Madurai - 625020
          </div>
        </div>
      </section>

      {/* Item List */}
      <section className="space-y-4 mb-8">
        <div className="flex items-center justify-between px-2">
          <h4 className="font-bold text-slate-800 dark:text-slate-200">Order Items (4)</h4>
          <span className="text-[10px] font-black text-brand bg-brand/10 px-2 py-0.5 rounded-full uppercase">WhatsApp</span>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className={cn(
              "glass-card p-4 rounded-2xl flex items-center justify-between transition-opacity",
              !item.available && "opacity-60"
            )}>
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold",
                  item.available ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300" : "bg-red-100 text-red-500"
                )}>
                  {item.qty}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                  {!item.available && <p className="text-[10px] font-black text-red-500 uppercase">Not Available</p>}
                </div>
              </div>

              {user?.role === 'manager' && (
                <button
                  onClick={() => toggleAvailability(item.id)}
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                    item.available ? "bg-slate-100 dark:bg-slate-800 text-slate-400" : "bg-red-500 text-white"
                  )}
                >
                  {item.available ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Order Notes */}
      <section className="glass-card p-5 rounded-3xl mb-8 bg-brand/5 border-brand/10">
        <div className="flex items-center gap-2 mb-2 text-brand">
          <MessageSquare className="w-4 h-4" />
          <h4 className="font-bold text-sm uppercase tracking-wider">Original Message</h4>
        </div>
        <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-relaxed italic">
          "Hi, need 5kg ponni rice, 2 pkts aavin milk, 1L gold winner oil and 1kg toor dal. Please deliver to Anna nagar by evening. Thanks."
        </p>
      </section>

      {/* Sticky Action Bar */}
      {user?.role === 'manager' && (
        <div className="fixed bottom-8 left-4 right-4 z-50">
          <div className="max-w-md mx-auto glass-card p-4 rounded-[2.5rem] shadow-2xl flex gap-3">
            <button className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-3xl font-bold text-sm active:scale-95 transition-all">
              Reject
            </button>
            <button className="flex-[2] py-4 bg-brand text-white rounded-3xl font-bold text-sm shadow-lg shadow-brand/20 active:scale-95 transition-all flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
