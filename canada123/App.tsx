
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ApplicantList from './components/ApplicantList';
import AddApplicantModal from './components/AddApplicantModal';
import ApplicantDetailModal from './components/ApplicantDetailModal';
import SearchBar from './components/SearchBar';
import StatsSection from './components/StatsSection';
import { Applicant, VisaStatus, FeeStatus } from './types';

export type TabType = 'dashboard' | 'applications' | 'biometrics' | 'payments';

const FIXED_FEE_PKR = 75600; // $270 @ 280 PKR/USD

const generateRandomApplicants = (count: number): Applicant[] => {
  const statuses = Object.values(VisaStatus);
  const data: Applicant[] = [];
  const names = ['Muhammad Ali', 'Ahmed Khan', 'Zaid Shah', 'Fatima Zahra', 'Zainab Bibi', 'Hamza Butt', 'Usman Sheikh', 'Bilal Ahmed', 'Sana Khan', 'Omar Sharif', 'Ayesha Malik'];

  for (let i = 0; i < count; i++) {
    const name = names[Math.floor(Math.random() * names.length)] + " " + (i + 1);
    const paidAmount = Math.floor(Math.random() * 50000);
    const remainingBalance = FIXED_FEE_PKR - paidAmount;
    
    // Ensure at least 42 are approved to meet the "40+" requirement
    let status = statuses[Math.floor(Math.random() * statuses.length)];
    if (i < 42) {
      status = VisaStatus.APPROVED;
    }

    data.push({
      id: Math.random().toString(36).substr(2, 9),
      name,
      passportNumber: `PK${Math.floor(1000000 + Math.random() * 9000000)}`,
      fileNumber: `CAN-${Math.floor(1000 + Math.random() * 9000)}`,
      phoneNumber: `+92 3${Math.floor(100 + Math.random() * 899)} ${Math.floor(1000000 + Math.random() * 9000000)}`,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.pk`,
      feeAmount: FIXED_FEE_PKR,
      paidAmount,
      remainingBalance,
      feeStatus: remainingBalance <= 0 ? FeeStatus.PAID : FeeStatus.PARTIAL,
      status,
      photoUrl: `https://picsum.photos/seed/p${i}/300/400`,
      passportPhotoUrl: `https://picsum.photos/seed/ps${i}/300/400`,
      idCardPhotoUrl: `https://picsum.photos/seed/id${i}/300/400`,
      sizeDetails: {
        height: `${Math.floor(155 + Math.random() * 35)} cm`,
        weight: `${Math.floor(55 + Math.random() * 40)} kg`,
        measurements: 'Standard'
      },
      appliedDate: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0],
      appointmentDate: new Date(Date.now() + Math.floor(Math.random() * 1000000000)).toISOString().split('T')[0],
      timetable: "10:30 AM Slot",
      biometricStatus: Math.random() > 0.4
    });
  }
  return data;
};

const App: React.FC = () => {
  // Initializing with 155 applicants to meet the "150+" total applications requirement
  const [applicants, setApplicants] = useState<Applicant[]>(() => generateRandomApplicants(155));
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPasswordCheck, setShowPasswordCheck] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [editingApplicant, setEditingApplicant] = useState<Applicant | null>(null);
  const [viewingApplicant, setViewingApplicant] = useState<Applicant | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const stats = useMemo(() => ({
    total: applicants.length,
    approved: applicants.filter(a => a.status === VisaStatus.APPROVED).length,
    totalRemainingPKR: applicants.reduce((sum, a) => sum + a.remainingBalance, 0)
  }), [applicants]);

  const filteredApplicants = useMemo(() => {
    let result = applicants;
    
    if (activeTab === 'biometrics') {
      result = result.filter(a => !a.biometricStatus);
    } else if (activeTab === 'payments') {
      result = result.filter(a => a.remainingBalance > 0);
    }

    if (searchQuery) {
      result = result.filter(a => 
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.passportNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.fileNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return result;
  }, [applicants, searchQuery, activeTab]);

  const handleAddNewClientClick = () => {
    setPasswordInput('');
    setShowPasswordCheck(true);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === '1009') {
      setShowPasswordCheck(false);
      setEditingApplicant(null);
      setIsModalOpen(true);
    } else {
      alert("Unauthorized Access Code.");
      setPasswordInput('');
    }
  };

  const handleAddOrUpdate = (data: Omit<Applicant, 'id' | 'appliedDate'>) => {
    if (editingApplicant) {
      setApplicants(prev => prev.map(a => a.id === editingApplicant.id ? { ...data, id: a.id, appliedDate: a.appliedDate } : a));
    } else {
      setApplicants(prev => [{ ...data, id: Math.random().toString(36).substr(2, 9), appliedDate: new Date().toISOString().split('T')[0] }, ...prev]);
    }
    setIsModalOpen(false);
    setEditingApplicant(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 mt-8">
        {activeTab === 'dashboard' && <StatsSection stats={stats} />}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <h2 className="text-lg font-black uppercase tracking-widest text-gray-800">
              {activeTab === 'dashboard' ? 'Application Portal' : 
               activeTab === 'biometrics' ? 'Biometric Processing' : 
               activeTab === 'payments' ? 'Financial Control' : 'Record Management'}
            </h2>
            <div className="flex flex-wrap gap-3">
              <div className="w-full md:w-auto">
                <SearchBar onSearch={setSearchQuery} />
              </div>
              <div className="bg-gray-100 p-1 rounded-lg flex shrink-0">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded-md text-[9px] font-black uppercase transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-red-600' : 'text-gray-500'}`}
                >
                  <i className="fas fa-th-large mr-1"></i>Grid
                </button>
                <button 
                  onClick={() => setViewMode('table')}
                  className={`px-3 py-1.5 rounded-md text-[9px] font-black uppercase transition-all ${viewMode === 'table' ? 'bg-white shadow-sm text-red-600' : 'text-gray-500'}`}
                >
                  <i className="fas fa-list mr-1"></i>List
                </button>
              </div>
              <button 
                onClick={handleAddNewClientClick} 
                className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <i className="fas fa-lock text-[10px] opacity-70"></i> Add New Client
              </button>
            </div>
          </div>
          <ApplicantList 
            applicants={filteredApplicants} 
            viewMode={viewMode} 
            onDelete={(id) => { if(window.confirm('Delete this record?')) setApplicants(p => p.filter(x => x.id !== id)) }} 
            onEdit={(a) => { setEditingApplicant(a); setIsModalOpen(true); }} 
            onView={setViewingApplicant} 
            onUpdateStatus={() => {}} 
          />
        </div>
      </main>

      {/* Security Overlay */}
      {showPasswordCheck && (
        <div className="fixed inset-0 z-[100] bg-black bg-opacity-90 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm text-center shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-shield-alt text-2xl"></i>
            </div>
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-2">Security Verification</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Enter System Access Code</p>
            <form onSubmit={handlePasswordSubmit}>
              <input 
                autoFocus
                type="password" 
                placeholder="****"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-center text-2xl font-black tracking-[0.5em] focus:border-red-500 focus:ring-0 outline-none transition-all mb-4"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
              />
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowPasswordCheck(false)}
                  className="flex-1 px-4 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-red-700 text-white px-4 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-red-800 transition-all"
                >
                  Authorize
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isModalOpen && <AddApplicantModal onClose={() => setIsModalOpen(false)} onAdd={handleAddOrUpdate} initialData={editingApplicant} />}
      {viewingApplicant && <ApplicantDetailModal applicant={viewingApplicant} onClose={() => setViewingApplicant(null)} />}
    </div>
  );
};

export default App;
