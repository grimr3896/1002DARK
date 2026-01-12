import type { LucideIcon } from "lucide-react";

export interface Department {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  departmentId: string;
  overview: string;
  responsibilities: string[];
  requirements: {
    education: string;
    experience: string;
    skills: string[];
  };
  specificDocuments: string[];
  employmentDetails: {
    contractType: string;
    workingHours: string;
    overtime: string;
    accommodation: string;
    insurance: string;
    travelSupport: string;
  };
  hourlyRate: number;
}

export interface Application {
  id: string;
  roleId: string;
  departmentId: string;
  roleName: string;
  departmentName: string,
  fullName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  nationality: string;
  phone: string;
  email: string;
  address: string;
  educationLevel: string;
  yearsOfExperience: number;
  documents: DocumentFile[];
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  adminNotes?: string;
}

export interface DocumentFile {
  name: string;
  url: string; // For simulation, this will be a blob URL or a fake URL
  file?: File;
}
