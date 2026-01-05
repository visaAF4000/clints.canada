
export enum VisaStatus {
  SUBMITTED = 'Submitted',
  PROCESSING = 'Processing',
  APPROVED = 'Approved',
  REFUSED = 'Refused',
  WITHDRAWN = 'Withdrawn'
}

export enum FeeStatus {
  PAID = 'Paid',
  PENDING = 'Pending',
  PARTIAL = 'Partial'
}

export interface SizeDetails {
  height: string;
  weight: string;
  measurements: string;
}

export interface Applicant {
  id: string;
  name: string;
  passportNumber: string;
  fileNumber: string;
  phoneNumber: string;
  email: string;
  feeAmount: number; // In PKR (Fixed $270)
  paidAmount: number; // In PKR (Manual Entry)
  remainingBalance: number; // In PKR (Manual Entry)
  feeStatus: FeeStatus;
  status: VisaStatus;
  photoUrl: string;
  passportPhotoUrl: string;
  idCardPhotoUrl: string;
  sizeDetails: SizeDetails;
  appliedDate: string;
  appointmentDate: string;
  timetable: string;
  biometricStatus: boolean;
}

export interface Stats {
  total: number;
  approved: number;
  totalRemainingPKR: number;
}
