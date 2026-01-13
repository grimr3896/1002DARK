
'use client';
import type { Application } from './types';

const now = new Date();

export const mockApplications: Application[] = [
  {
    id: 'mock-app-1',
    fullName: 'John Doe',
    roleName: 'Software Developer',
    departmentName: 'Information Technology',
    submittedAt: new Date(now.setDate(now.getDate() - 1)),
    status: 'Pending',
    roleId: 'software-developer',
    departmentId: 'it',
    dateOfBirth: '1990-01-15',
    gender: 'Male',
    nationality: 'American',
    phone: '123-456-7890',
    email: 'john.doe@example.com',
    address: '123 Main St, Anytown, USA',
    educationLevel: 'Bachelor\'s Degree',
    yearsOfExperience: 5,
    documents: [
      { name: 'Updated CV', url: '#', fileName: 'JohnDoe_CV.pdf' },
      { name: 'Passport', url: '#', fileName: 'JohnDoe_Passport.jpg' },
      { name: 'Academic Certificates', url: '#', fileName: 'JohnDoe_Degree.pdf' },
    ],
    adminNotes: 'Promising candidate. Technical skills look strong.'
  },
  {
    id: 'mock-app-2',
    fullName: 'Jane Smith',
    roleName: 'Hotel Receptionist',
    departmentName: 'Hospitality & Tourism',
    submittedAt: new Date(now.setDate(now.getDate() - 2)),
    status: 'Approved',
    roleId: 'hotel-receptionist',
    departmentId: 'hospitality',
    dateOfBirth: '1995-05-20',
    gender: 'Female',
    nationality: 'British',
    phone: '987-654-3210',
    email: 'jane.smith@example.com',
    address: '456 Oak Ave, London, UK',
    educationLevel: 'High School Diploma',
    yearsOfExperience: 2,
    documents: [
      { name: 'Updated CV', url: '#', fileName: 'JaneSmith_CV.pdf' },
      { name: 'Passport', url: '#', fileName: 'JaneSmith_Passport.jpg' },
    ],
    adminNotes: 'Excellent customer service experience. Approved for interview.'
  },
  {
    id: 'mock-app-3',
    fullName: 'Carlos Garcia',
    roleName: 'Construction Worker',
    departmentName: 'Construction',
    submittedAt: new Date(now.setDate(now.getDate() - 3)),
    status: 'Rejected',
    roleId: 'construction-worker',
    departmentId: 'construction',
    dateOfBirth: '1988-11-30',
    gender: 'Male',
    nationality: 'Mexican',
    phone: '555-123-4567',
    email: 'carlos.g@example.com',
    address: '789 Pine St, Mexico City, MX',
    educationLevel: 'Trade School',
    yearsOfExperience: 8,
    documents: [
      { name: 'Updated CV', url: '#', fileName: 'Carlos_CV.pdf' },
      { name: 'Safety Training Certificate', url: '#', fileName: 'Carlos_Safety.pdf' },
    ],
    adminNotes: 'Lacks required certification for this specific project. Rejected.'
  },
];
