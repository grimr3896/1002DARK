'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// The application submission action is kept simple. 
// In a real app, this would handle file uploads to a storage service and save data to a database.
// For this project, the client will save the data to localStorage after this action returns success.
const applicationSchema = z.object({
    fullName: z.string().min(2, "Full name is required."),
    // other fields are not validated here for simplicity as they are handled client-side
});

export async function submitApplication(prevState: any, formData: FormData) {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

    const validatedFields = applicationSchema.safeParse({
        fullName: formData.get('fullName'),
    });

    if (!validatedFields.success) {
        return {
            message: 'Invalid data. Please check your inputs.',
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    // In a real app, process file uploads and save to DB here.
    // For this demo, we just return success.
    return { message: 'Application submitted successfully!', success: true };
}
