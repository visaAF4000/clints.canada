
import React, { useState } from 'react';
import { Applicant, VisaStatus } from '../types';
import { GoogleGenAI } from "@google/genai";

interface ApplicantDetailModalProps {
  applicant: Applicant;
  onClose: () => void;
}

const formatPKR = (amount: number) => {
  return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(amount);
};

const ApplicantDetailModal: React.FC<ApplicantDetailModalProps> = ({ applicant, onClose }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const generateAIDossier = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `
        Act as a Senior Verification Officer. 
        Generate a professional verification dossier for:
        Client: ${applicant.name}
        Passport: ${applicant.passportNumber}
        Height: ${applicant.sizeDetails.height}
        Fee Paid: ${formatPKR(applicant.paidAmount)}
        Balance: ${formatPKR(applicant.remainingBalance)}
        
        Provide a 3-paragraph official verification statement regarding document authenticity.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAiReport(response.text || "Report generated successfully.");
      setTimeout(() => window.print(), 500);
    } catch (error) {
      console.error(error);
      window.print();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-black bg-opacity-90 flex items-center justify-center p-4 print:p-0 print:bg-white">
      <div className="bg-white rounded-[2rem] w-full max-w-5xl overflow-hidden shadow-2xl print:shadow-none print:rounded-none">
        {/* Header */}
        <div className="bg-gray-50 border-b p-6 flex justify-between items-center print:bg-white print:border-b-4 print:border-black">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-red-700 text-white rounded-2xl flex items-center justify-center print:border-2 print:border-black print:text-black print:bg-white">
               <i className="fas fa-file-contract text-xl"></i>
             </div>
             <div>
               <h2 className="text-xl font-black uppercase tracking-tight print:text-2xl">Official Client Dossier</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Digital Authentication: {applicant.fileNumber || applicant.id}</p>
             </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl bg-white border flex items-center justify-center hover:text-red-700 transition-all print:hidden">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-8 space-y-8 overflow-y-auto max-h-[85vh] print:p-4 print:overflow-visible">
          {/* Photos Row: Showing all 3 together */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2 flex flex-col items-center">
               <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Client Photograph</span>
               <img src={applicant.photoUrl} className="w-full aspect-[3/4] object-cover rounded-3xl border-2 border-white shadow-xl ring-1 ring-gray-100 print:border-black print:rounded-none" alt="Person" />
            </div>
            <div className="space-y-2 flex flex-col items-center">
               <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Passport Scan</span>
               <img src={applicant.passportPhotoUrl} className="w-full aspect-[3/4] object-cover rounded-3xl border-2 border-white shadow-xl ring-1 ring-gray-100 print:border-black print:rounded-none" alt="Passport" />
            </div>
            <div className="space-y-2 flex flex-col items-center">
               <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Identity Card Scan</span>
               <img src={applicant.idCardPhotoUrl} className="w-full aspect-[3/4] object-cover rounded-3xl border-2 border-white shadow-xl ring-1 ring-gray-100 print:border-black print:rounded-none" alt="ID Card" />
            </div>
          </div>

          {/* Details Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:block print:space-y-6">
             <div className="p-6 bg-gray-50 rounded-3xl border print:bg-white print:border-black">
                <h4 className="text-[10px] font-black uppercase text-gray-400 mb-4">Identity Details</h4>
                <div className="grid grid-cols-2 gap-6">
                   <div>
                      <span className="text-[9px] font-black text-gray-400 uppercase">Legal Name</span>
                      <div className="text-xl font-black text-gray-900">{applicant.name}</div>
                   </div>
                   <div>
                      <span className="text-[9px] font-black text-gray-400 uppercase">Passport No.</span>
                      <div className="text-xl font-black text-gray-900">{applicant.passportNumber}</div>
                   </div>
                   <div>
                      <span className="text-[9px] font-black text-gray-400 uppercase">Height</span>
                      <div className="text-sm font-black text-gray-700">{applicant.sizeDetails.height || 'N/A'}</div>
                   </div>
                   <div>
                      <span className="text-[9px] font-black text-gray-400 uppercase">Contact</span>
                      <div className="text-sm font-black text-gray-700">{applicant.phoneNumber}</div>
                   </div>
                </div>
             </div>

             <div className="p-6 bg-gray-900 text-white rounded-3xl shadow-2xl print:bg-white print:text-black print:border-2 print:border-black">
                <h4 className="text-[10px] font-black text-red-500 uppercase mb-4">Financial Records (PKR)</h4>
                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black text-gray-500 uppercase">Total Fee ($270)</span>
                      <span className="text-lg font-black">{formatPKR(applicant.feeAmount)}</span>
                   </div>
                   <div className="flex justify-between items-center border-t border-gray-800 pt-2">
                      <span className="text-[9px] font-black text-green-500 uppercase">Total Paid</span>
                      <span className="text-lg font-black text-green-400">{formatPKR(applicant.paidAmount)}</span>
                   </div>
                   <div className="flex justify-between items-center border-t border-gray-800 pt-2">
                      <span className="text-[10px] font-black text-red-500 uppercase">Remaining Balance</span>
                      <span className="text-2xl font-black text-red-600">{formatPKR(applicant.remainingBalance)}</span>
                   </div>
                </div>
             </div>
          </div>

          {aiReport && (
            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 print:bg-white print:border-black print:mt-8">
               <h4 className="text-[10px] font-black text-blue-700 uppercase mb-3 flex items-center">
                 <i className="fas fa-shield-alt mr-2"></i> Verification Summary from Google AI
               </h4>
               <p className="text-xs leading-relaxed font-medium text-gray-700 print:text-black">{aiReport}</p>
            </div>
          )}

          <div className="hidden print:block text-center border-t-2 border-black pt-8 mt-12">
             <p className="text-[9px] font-black uppercase tracking-widest italic opacity-50">Authenticated Document - Secure Portal Entry GAMS-{applicant.id.toUpperCase()}</p>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t flex justify-end gap-4 print:hidden">
           <button onClick={() => window.print()} className="bg-white border text-gray-700 px-6 py-3 rounded-2xl text-[10px] font-black uppercase hover:bg-gray-100 transition-all flex items-center gap-2">
             <i className="fas fa-print"></i> Quick Print
           </button>
           <button onClick={generateAIDossier} disabled={isGenerating} className="bg-red-700 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase shadow-lg hover:bg-red-800 transition-all flex items-center gap-2">
             {isGenerating ? <><i className="fas fa-spinner fa-spin"></i> Processing...</> : <><i className="fas fa-download"></i> Download Verified PDF</>}
           </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicantDetailModal;
