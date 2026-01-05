
import React from 'react';
import { TabType } from '../App';

interface HeaderProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Signature Bar */}
        <div className="flex justify-between items-center h-16 py-4">
          <div className="flex items-center">
            <img 
              src="https://www.canada.ca/etc/designs/canada/wet-boew/assets/sig-blk-en.svg" 
              alt="Government of Canada" 
              className="h-8 md:h-10"
            />
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-[10px] font-black uppercase text-gray-500 tracking-tighter hidden md:block">English / Français</span>
            <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center text-red-600 border border-red-100 shadow-sm">
              <i className="fas fa-user-shield"></i>
            </div>
          </div>
        </div>
      </div>
      
      {/* Red Department Banner & Usable Navigation */}
      <div className="bg-red-700 text-white shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase">IRCC Portal</h1>
            <p className="text-red-200 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Global Applicant Management System</p>
          </div>
          <nav className="mt-6 md:mt-0 flex space-x-2 overflow-x-auto">
            <button 
              onClick={() => onTabChange('dashboard')}
              className={`px-4 py-2 rounded-lg transition text-[11px] font-black uppercase tracking-widest ${activeTab === 'dashboard' ? 'bg-white text-red-700 shadow-md' : 'hover:bg-red-800 text-red-100'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => onTabChange('applications')}
              className={`px-4 py-2 rounded-lg transition text-[11px] font-black uppercase tracking-widest ${activeTab === 'applications' ? 'bg-white text-red-700 shadow-md' : 'hover:bg-red-800 text-red-100'}`}
            >
              Applications
            </button>
            <button 
              onClick={() => onTabChange('biometrics')}
              className={`px-4 py-2 rounded-lg transition text-[11px] font-black uppercase tracking-widest ${activeTab === 'biometrics' ? 'bg-white text-red-700 shadow-md' : 'hover:bg-red-800 text-red-100'}`}
            >
              Biometrics
            </button>
            <button 
              onClick={() => onTabChange('payments')}
              className={`px-4 py-2 rounded-lg transition text-[11px] font-black uppercase tracking-widest ${activeTab === 'payments' ? 'bg-white text-red-700 shadow-md' : 'hover:bg-red-800 text-red-100'}`}
            >
              Payments
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
