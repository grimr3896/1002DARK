'use server';

import { z } from 'zod';
import { db, storage } from '@/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';
import { getDownloadURL } from 'firebase-admin/storage';
import { revalidatePath } from 'next/cache';

// The application submission action is updated to handle file uploads to Firebase Storage
// and save data to Firestore.
const applicationSchema = z.object({
  fullName: z.string().min(2, 'Full name is required.'),
  dateOfBirth: z.string().min(1, 'Date of birth is required.'),
  gender: z.string().min(1, 'Gender is required.'),
  nationality: z.string().min(2, 'Nationality is required.'),
  phone: z.string().min(5, 'A valid phone number is required.'),
  email: z.string().email('Please enter a valid email address.'),
  address: z.string().min(10, 'Full address is required.'),
  educationLevel: z.string().min(3, 'Highest level of education is required.'),
  yearsOfExperience: z.coerce.number().min(0, 'Years of experience cannot be negative.'),
  roleId: z.string(),
  departmentId: z.string(),
  roleName: z.string(),
  departmentName: z.string(),
});

type DocumentFile = {
  name: string;
  file: File;
};

export async function submitApplication(prevState: any, formData: FormData) {
  const validatedFields = applicationSchema.safeParse({
    fullName: formData.get('fullName'),
    dateOfBirth: formData.get('dateOfBirth'),
    gender: formData.get('gender'),
    nationality: formData.get('nationality'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    address: formData.get('address'),
    educationLevel: formData.get('educationLevel'),
    yearsOfExperience: formData.get('yearsOfExperience'),
    roleId: formData.get('roleId'),
    departmentId: formData.get('departmentId'),
    roleName: formData.get('roleName'),
    departmentName: formData.get('departmentName'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid data. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { roleId, fullName, ...applicantData } = validatedFields.data;

  try {
    // 1. Save applicant data to Firestore
    const applicantRef = await db.collection('applications').add({
      ...applicantData,
      status: 'Pending',
      submittedAt: FieldValue.serverTimestamp(),
    });
    const applicantId = applicantRef.id;

    // 2. Handle file uploads
    const documentEntries = Array.from(formData.entries())
      .filter(([key]) => key.startsWith('documents['))
      .reduce((acc, [key, value]) => {
        const match = key.match(/documents\[(\d+)\]\[(name|file)\]/);
        if (match) {
          const index = parseInt(match[1], 10);
          const field = match[2];
          if (!acc[index]) acc[index] = {} as any;
          acc[index][field] = value;
        }
        return acc;
      }, [] as DocumentFile[]);

    const uploadedDocuments = [];

    for (const doc of documentEntries) {
      if (doc.file && doc.file.size > 0) {
        const safeName = `${fullName.replace(/ /g, '_')}_${doc.name.replace(/ /g, '_')}_${Date.now()}.${doc.file.name.split('.').pop()}`;
        const folder = `applications/job_${roleId}/applicant_${applicantId}/`;
        const filePath = `${folder}${safeName}`;
        
        const fileBuffer = Buffer.from(await doc.file.arrayBuffer());
        
        const fileRef = storage.bucket().file(filePath);

        await fileRef.save(fileBuffer, {
          metadata: {
            contentType: doc.file.type,
          },
        });

        const downloadURL = await getDownloadURL(fileRef);

        uploadedDocuments.push({
          name: doc.name,
          fileName: safeName,
          path: filePath,
          url: downloadURL,
        });
      }
    }
    
    // 3. Update applicant with document info
    await applicantRef.update({ documents: uploadedDocuments });
    
    revalidatePath('/admin/dashboard');

    return { message: 'Application submitted successfully!', success: true };

  } catch (error) {
    console.error("Error submitting application:", error);
    return {
      message: 'An unexpected error occurred. Please try again.',
      errors: {},
    };
  }
}
