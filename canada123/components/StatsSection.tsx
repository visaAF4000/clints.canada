
import React from 'react';
import { Stats } from '../types';

interface StatsSectionProps {
  stats: Stats;
}

const formatPKR = (amount: number) => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0
  }).format(amount);
};

const StatsSection: React.FC<StatsSectionProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {/* Total Applications Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-blue-100 transition-all">
        <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 transition-transform group-hover:scale-110">
          <i className="fas fa-file-invoice text-2xl"></i>
        </div>
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Total Applications</p>
          <h3 className="text-3xl font-black text-gray-800 mt-1">{stats.total}</h3>
        </div>
      </div>

      {/* Approved Visas Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-green-100 transition-all">
        <div className="bg-green-50 p-4 rounded-2xl text-green-600 transition-transform group-hover:scale-110">
          <i className="fas fa-passport text-2xl"></i>
        </div>
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Approved Visas</p>
          <h3 className="text-3xl font-black text-green-600 mt-1">{stats.approved}</h3>
        </div>
      </div>

      {/* Total Outstanding PKR Card */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-xl flex items-center gap-6 group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-5">
            <i className="fas fa-money-bill-wave text-6xl text-white"></i>
        </div>
        <div className="bg-red-700 p-4 rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110 z-10">
          <i className="fas fa-wallet text-2xl"></i>
        </div>
        <div className="z-10">
          <p className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Total Outstanding (PKR)</p>
          <h3 className="text-2xl font-black text-white mt-1">
            {formatPKR(stats.totalRemainingPKR)}
          </h3>
          <p className="text-[9px] font-bold text-gray-500 uppercase mt-1">Sum of All Accounts</p>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
