'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const loginSchema = z.object({
  password: z.string(),
});

export async function login(prevState: any, formData: FormData) {
  try {
    const parsed = loginSchema.parse({
      password: formData.get('password'),
    });

    // In a real app, you'd check this against a hashed password in a database.
    // For this academic project, we'll use a simple environment variable.
    if (parsed.password === (process.env.ADMIN_PASSWORD || 'admin')) {
      const cookieStore = cookies();
      cookieStore.set('admin-auth', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24, // 24 hours
        path: '/',
      });
      // Redirect must be outside of try/catch: https://github.com/vercel/next.js/issues/55599
    } else {
      return { message: 'Invalid password.' };
    }
  } catch (e) {
    return { message: 'An error occurred.' };
  }
  redirect('/admin/dashboard');
}

export async function logout() {
  const cookieStore = cookies();
  cookieStore.delete('admin-auth');
  redirect('/admin');
}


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
