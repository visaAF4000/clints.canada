
import React, { useState, useEffect, useRef } from 'react';
import { Applicant, VisaStatus, FeeStatus } from '../types';

interface AddApplicantModalProps {
  onClose: () => void;
  onAdd: (applicant: Omit<Applicant, 'id' | 'appliedDate'>) => void;
  initialData?: Applicant | null;
}

const FIXED_FEE_PKR = 75600; // $270 Fixed

const AddApplicantModal: React.FC<AddApplicantModalProps> = ({ onClose, onAdd, initialData }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeSlot, setActiveSlot] = useState<'profile' | 'passport' | 'idCard'>('profile');

  const [formData, setFormData] = useState({
    name: '',
    passportNumber: '',
    fileNumber: '',
    phoneNumber: '',
    email: '',
    feeAmount: FIXED_FEE_PKR,
    paidAmount: 0,
    remainingBalance: FIXED_FEE_PKR,
    feeStatus: FeeStatus.PENDING,
    status: VisaStatus.SUBMITTED,
    photoUrl: 'https://picsum.photos/seed/profile/200/200',
    passportPhotoUrl: 'https://picsum.photos/seed/passport/200/200',
    idCardPhotoUrl: 'https://picsum.photos/seed/id/200/200',
    sizeDetails: { height: '', weight: '', measurements: '' },
    appointmentDate: new Date().toISOString().split('T')[0],
    timetable: '',
    biometricStatus: false
  });

  useEffect(() => {
    if (initialData) setFormData({ ...initialData });
  }, [initialData]);

  const updateField = (field: string, value: any) => setFormData(prev => ({ ...prev, [field]: value }));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-80 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl">
        <div className="bg-red-700 p-6 text-white flex justify-between items-center">
          <h2 className="text-xl font-black uppercase tracking-widest">Client Registration</h2>
          <button onClick={onClose}><i className="fas fa-times text-2xl"></i></button>
        </div>

        <div className="p-8">
          {/* Step Indicator */}
          <div className="flex justify-between mb-8 border-b pb-4">
             {[1, 2, 3].map(s => (
               <button key={s} onClick={() => setCurrentStep(s)} className={`text-[10px] font-black uppercase tracking-widest ${currentStep === s ? 'text-red-700 border-b-2 border-red-700' : 'text-gray-400'}`}>
                 Step {s}: {s === 1 ? 'Personal' : s === 2 ? 'Images' : 'Payments'}
               </button>
             ))}
          </div>

          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400">Client Name</label>
                  <input type="text" className="w-full p-3 bg-gray-50 border rounded-xl font-bold" value={formData.name} onChange={e => updateField('name', e.target.value)} />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400">Passport / ID No.</label>
                  <input type="text" className="w-full p-3 bg-gray-50 border rounded-xl font-bold" value={formData.passportNumber} onChange={e => updateField('passportNumber', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400">Phone Number</label>
                  <input type="text" className="w-full p-3 bg-gray-50 border rounded-xl font-bold" value={formData.phoneNumber} onChange={e => updateField('phoneNumber', e.target.value)} />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400">Height (cm)</label>
                  <input type="text" className="w-full p-3 bg-gray-50 border rounded-xl font-bold" value={formData.sizeDetails.height} onChange={e => setFormData(p => ({...p, sizeDetails: {...p.sizeDetails, height: e.target.value}}))} />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="grid grid-cols-3 gap-4 animate-in fade-in">
               <div className="flex flex-col items-center gap-2">
                 <span className="text-[10px] font-black uppercase text-gray-400">Profile</span>
                 <div onClick={() => { setActiveSlot('profile'); fileInputRef.current?.click(); }} className="w-full aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden cursor-pointer border-2 border-dashed border-gray-300">
                    <img src={formData.photoUrl} className="w-full h-full object-cover" />
                 </div>
               </div>
               <div className="flex flex-col items-center gap-2">
                 <span className="text-[10px] font-black uppercase text-gray-400">Passport</span>
                 <div onClick={() => { setActiveSlot('passport'); fileInputRef.current?.click(); }} className="w-full aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden cursor-pointer border-2 border-dashed border-gray-300">
                    <img src={formData.passportPhotoUrl} className="w-full h-full object-cover" />
                 </div>
               </div>
               <div className="flex flex-col items-center gap-2">
                 <span className="text-[10px] font-black uppercase text-gray-400">ID Card</span>
                 <div onClick={() => { setActiveSlot('idCard'); fileInputRef.current?.click(); }} className="w-full aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden cursor-pointer border-2 border-dashed border-gray-300">
                    <img src={formData.idCardPhotoUrl} className="w-full h-full object-cover" />
                 </div>
               </div>
               <input type="file" className="hidden" ref={fileInputRef} onChange={e => {
                 const file = e.target.files?.[0];
                 if (file) {
                    const r = new FileReader();
                    r.onload = () => {
                      const res = r.result as string;
                      if (activeSlot === 'profile') updateField('photoUrl', res);
                      else if (activeSlot === 'passport') updateField('passportPhotoUrl', res);
                      else updateField('idCardPhotoUrl', res);
                    };
                    r.readAsDataURL(file);
                 }
               }} />
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-gray-900 p-6 rounded-3xl text-white">
                <div className="flex justify-between items-center mb-6">
                   <span className="text-[10px] font-black uppercase text-gray-500">Fixed Total Fee</span>
                   <div className="text-2xl font-black text-red-500">Rs. {FIXED_FEE_PKR.toLocaleString()} <span className="text-xs text-gray-600">($270)</span></div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Type Amount Paid (PKR)</label>
                    <input type="number" className="w-full p-4 bg-gray-800 border-none rounded-2xl text-xl font-black text-green-400 outline-none focus:ring-2 focus:ring-green-500" value={formData.paidAmount} onChange={e => updateField('paidAmount', Number(e.target.value))} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-1">Type Remaining Balance (PKR)</label>
                    <input type="number" className="w-full p-4 bg-gray-800 border-none rounded-2xl text-xl font-black text-red-600 outline-none focus:ring-2 focus:ring-red-500" value={formData.remainingBalance} onChange={e => updateField('remainingBalance', Number(e.target.value))} />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-between gap-4">
             <button onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose()} className="px-6 py-3 rounded-xl font-black uppercase text-[10px] bg-gray-100 text-gray-500">Back</button>
             {currentStep < 3 ? (
               <button onClick={() => setCurrentStep(currentStep + 1)} className="px-10 py-3 rounded-xl font-black uppercase text-[10px] bg-gray-900 text-white">Next Step</button>
             ) : (
               <button onClick={() => onAdd(formData)} className="px-12 py-3 rounded-xl font-black uppercase text-[10px] bg-red-700 text-white shadow-lg">Save Client</button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddApplicantModal;
