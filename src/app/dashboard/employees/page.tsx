'use client';

import { UserPlus, Star, Clock, CheckCircle2, MoreVertical, Shield } from 'lucide-react';

export default function EmployeesPage() {
  const employees = [
    { id: 1, name: 'John Employee', role: 'Packer', active: true, rating: 4.8, orders: 156, avgTime: '12m' },
    { id: 2, name: 'Muthu Kumar', role: 'Packer', active: true, rating: 4.9, orders: 204, avgTime: '10m' },
    { id: 3, name: 'Anjali Devi', role: 'Delivery', active: false, rating: 4.7, orders: 98, avgTime: '18m' },
  ];

  return (
    <div className="space-y-6 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Employees</h2>
          <p className="text-sm font-bold text-slate-500">Manage your team</p>
        </div>
        <button className="p-3 bg-brand text-white rounded-2xl shadow-lg shadow-brand/20 active:scale-95 transition-all">
          <UserPlus className="w-6 h-6" />
        </button>
      </header>

      {/* Staff Stats Snapshot */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 rounded-3xl bg-brand/5 border-brand/10">
           <p className="text-[10px] font-black text-brand uppercase tracking-widest">Active Now</p>
           <p className="text-3xl font-black text-slate-900 dark:text-white">2 / 5</p>
        </div>
        <div className="glass-card p-4 rounded-3xl bg-green-500/5 border-green-500/10">
           <p className="text-[10px] font-black text-green-500 uppercase tracking-widest">Avg Efficiency</p>
           <p className="text-3xl font-black text-slate-900 dark:text-white">96%</p>
        </div>
      </div>

      {/* Employee List */}
      <div className="space-y-4">
        {employees.map((emp) => (
          <div key={emp.id} className="glass-card p-5 rounded-[2rem] relative overflow-hidden">
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-xl text-slate-400">
                    {emp.name[0]}
                  </div>
                  {emp.active && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{emp.name}</h4>
                  <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Shield className="w-3 h-3" /> {emp.role}
                  </p>
                </div>
              </div>
              <button className="p-2 text-slate-400">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-6">
               <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl text-center">
                  <p className="text-[8px] font-black text-slate-400 uppercase">Rating</p>
                  <p className="text-xs font-black text-slate-900 dark:text-white flex items-center justify-center gap-0.5">
                    {emp.rating} <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                  </p>
               </div>
               <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl text-center">
                  <p className="text-[8px] font-black text-slate-400 uppercase">Orders</p>
                  <p className="text-xs font-black text-slate-900 dark:text-white">{emp.orders}</p>
               </div>
               <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl text-center">
                  <p className="text-[8px] font-black text-slate-400 uppercase">Avg Time</p>
                  <p className="text-xs font-black text-slate-900 dark:text-white">{emp.avgTime}</p>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
