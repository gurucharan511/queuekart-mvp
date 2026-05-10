'use client';

import { Search, UserPlus, Phone, MapPin, History, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const customers = [
    { id: 1, name: 'Rajesh Kumar', phone: '+91 98400 12345', orders: 12, lastOrder: '2 days ago' },
    { id: 2, name: 'Priya Dharshini', phone: '+91 97200 54321', orders: 8, lastOrder: 'Today' },
    { id: 3, name: 'Senthil Nathan', phone: '+91 99400 88776', orders: 24, lastOrder: '1 week ago' },
    { id: 4, name: 'Meenakshi Amman', phone: '+91 98800 11223', orders: 5, lastOrder: '3 weeks ago' },
  ];

  return (
    <div className="space-y-6 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Customers</h2>
          <p className="text-sm font-bold text-slate-500">Directory & History</p>
        </div>
        <button className="p-3 bg-brand text-white rounded-2xl shadow-lg shadow-brand/20 active:scale-95 transition-all">
          <UserPlus className="w-6 h-6" />
        </button>
      </header>

      {/* Search */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or phone..."
          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:border-brand/30 transition-all font-medium"
        />
      </div>

      {/* Customer List */}
      <div className="space-y-3">
        {customers.map((customer) => (
          <div key={customer.id} className="glass-card p-4 rounded-3xl flex items-center justify-between active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-slate-400">
                {customer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">{customer.name}</h4>
                <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {customer.phone}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end text-brand font-black text-xs uppercase">
                <History className="w-3 h-3" />
                {customer.orders} orders
              </div>
              <p className="text-[10px] font-bold text-slate-400 mt-0.5">Last: {customer.lastOrder}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
