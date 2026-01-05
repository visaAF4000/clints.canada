
import React from 'react';
import { Applicant, VisaStatus } from '../types';

interface ApplicantListProps {
  applicants: Applicant[];
  viewMode: 'grid' | 'table';
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: VisaStatus) => void;
  onEdit: (applicant: Applicant) => void;
  onView: (applicant: Applicant) => void;
}

const formatPKR = (amount: number) => {
  return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(amount);
};

const ApplicantList: React.FC<ApplicantListProps> = ({ applicants, viewMode, onDelete, onEdit, onUpdateStatus, onView }) => {
  const getStatusBadge = (status: VisaStatus) => {
    switch (status) {
      case VisaStatus.APPROVED:
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-green-100 text-green-700 shadow-sm"><i className="fas fa-check-circle mr-1"></i>Approved</span>;
      case VisaStatus.PROCESSING:
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-orange-100 text-orange-700 shadow-sm"><i className="fas fa-sync-alt fa-spin mr-1"></i>Processing</span>;
      case VisaStatus.REFUSED:
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-100 text-red-700 shadow-sm"><i className="fas fa-ban mr-1"></i>Refused</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-100 text-gray-700 shadow-sm"><i className="fas fa-file-alt mr-1"></i>Submitted</span>;
    }
  };

  if (viewMode === 'table') {
    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Applicant Details</th>
              <th className="px-6 py-4 text-left text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Metrics</th>
              <th className="px-6 py-4 text-left text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Paid (PKR)</th>
              <th className="px-6 py-4 text-left text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Balance (PKR)</th>
              <th className="px-6 py-4 text-right text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {applicants.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50 transition-colors group cursor-pointer" onClick={() => onView(a)}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img src={a.photoUrl} className="w-10 h-10 rounded-lg object-cover shadow-sm" alt="" />
                    <div>
                      <div className="text-sm font-black text-gray-900 group-hover:text-red-700">{a.name}</div>
                      <div className="text-[10px] font-bold text-gray-400">{a.passportNumber}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                   <div className="text-[11px] font-bold text-gray-600">{a.sizeDetails.height} / {a.sizeDetails.weight}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-green-600 font-black text-sm">{formatPKR(a.paidAmount)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-red-600 font-black text-sm">{formatPKR(a.remainingBalance)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onEdit(a)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><i className="fas fa-edit"></i></button>
                    <button onClick={() => onDelete(a.id)} className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><i className="fas fa-trash"></i></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {applicants.map((a) => (
        <div key={a.id} onClick={() => onView(a)} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex flex-col relative overflow-hidden transition-all hover:shadow-xl hover:border-red-100 group cursor-pointer">
          <div className="absolute top-0 right-0 p-4">
             {getStatusBadge(a.status)}
          </div>

          <div className="flex items-center gap-5 mb-6">
            <div className="relative">
              <img src={a.photoUrl} alt={a.name} className="w-20 h-24 object-cover rounded-2xl shadow-lg bg-gray-50 border-2 border-white ring-1 ring-gray-100" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-red-600 border border-gray-100">
                <i className={`fas ${a.biometricStatus ? 'fa-fingerprint' : 'fa-hourglass-start'} text-xs`}></i>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-black text-gray-900 leading-tight group-hover:text-red-700 transition-colors">{a.name}</h4>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{a.fileNumber}</p>
              <div className="flex items-center text-[11px] text-gray-500 mt-3 font-black uppercase tracking-tighter">
                <i className="fas fa-id-card-alt mr-2 text-red-500"></i> {a.passportNumber}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-black text-gray-400 uppercase block">Size H/W</span>
                <span className="text-xs font-black text-gray-700">{a.sizeDetails.height} / {a.sizeDetails.weight}</span>
             </div>
             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-black text-gray-400 uppercase block">Total Fee</span>
                <span className="text-xs font-black text-gray-700">{formatPKR(a.feeAmount)}</span>
             </div>
          </div>

          <div className="space-y-4 bg-gray-900 text-white p-5 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Amount Paid</span>
              <div className="text-sm font-black text-green-400">{formatPKR(a.paidAmount)}</div>
            </div>
            <div className="pt-3 border-t border-gray-800 flex justify-between items-center">
              <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">Balance</span>
              <div className="text-2xl font-black text-red-600">{formatPKR(a.remainingBalance)}</div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50" onClick={(e) => e.stopPropagation()}>
             <div className="flex gap-4">
                <button onClick={() => onEdit(a)} className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-800 transition-colors">Edit</button>
                <button onClick={() => onDelete(a.id)} className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors">Delete</button>
             </div>
             <div className="flex gap-2">
                <button className="bg-white border border-gray-200 text-gray-400 w-8 h-8 rounded-lg hover:text-red-600 hover:border-red-200 transition-all" onClick={() => onView(a)}>
                  <i className="fas fa-expand text-xs"></i>
                </button>
                <button className="bg-red-700 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md hover:bg-red-800 transition-all flex items-center gap-2">
                    <i className="fas fa-print"></i>
                </button>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ApplicantList;
