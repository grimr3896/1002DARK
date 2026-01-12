'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFormState } from 'react-dom';
import { useRouter } from 'next/navigation';

import type { Role, Department, DocumentFile } from '@/lib/types';
import { submitApplication } from '@/lib/actions';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import { FileUpload } from '@/components/shared/file-upload';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface ApplicationFormProps {
  role: Role;
  department: Department;
  tailoredDocs: string[];
}

const formSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  dateOfBirth: z.date({ required_error: 'Date of birth is required.' }),
  gender: z.string({ required_error: 'Please select a gender.' }),
  nationality: z.string().min(2, { message: 'Nationality is required.' }),
  phone: z.string().min(5, { message: 'A valid phone number is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  address: z.string().min(10, { message: 'Address is required.' }),
  educationLevel: z.string().min(3, { message: 'Education level is required.' }),
  yearsOfExperience: z.coerce.number().min(0, { message: 'Years of experience cannot be negative.' }),
});

export function ApplicationForm({ role, department, tailoredDocs }: ApplicationFormProps) {
  const [documents, setDocuments] = useState<DocumentFile[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  const [state, formAction] = useFormState(submitApplication, { message: '', success: false });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      nationality: '',
      phone: '',
      email: '',
      address: '',
      educationLevel: '',
      yearsOfExperience: 0,
    },
  });

  const { isSubmitting } = form.formState;

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Application Submitted!",
        description: "We have received your application and will be in touch soon.",
      });
      // In a real app, this data would come from the successful server action response.
      // For this demo, we construct it on the client and save to localStorage.
      const submittedData = form.getValues();
      const newApplication = {
        id: `app-${Date.now()}`,
        roleId: role.id,
        departmentId: department.id,
        roleName: role.name,
        departmentName: department.name,
        fullName: submittedData.fullName,
        dateOfBirth: format(submittedData.dateOfBirth, 'yyyy-MM-dd'),
        gender: submittedData.gender,
        nationality: submittedData.nationality,
        phone: submittedData.phone,
        email: submittedData.email,
        address: submittedData.address,
        educationLevel: submittedData.educationLevel,
        yearsOfExperience: submittedData.yearsOfExperience,
        documents: documents.map(d => ({ name: d.name, url: '#' })), // Don't store file content
        submittedAt: new Date().toISOString(),
        status: 'Pending',
      };
      const existingApps = JSON.parse(localStorage.getItem('applications') || '[]');
      localStorage.setItem('applications', JSON.stringify([newApplication, ...existingApps]));

      router.push('/apply/success');
    } else if (state.message && !state.success) {
      toast({
        title: "Submission Failed",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, router, toast, form, documents, role, department]);

  function handleFileChange(docName: string, file: File | null) {
    setDocuments(prev => {
      const existing = prev.find(d => d.name === docName);
      if (file) {
        if (existing) {
          return prev.map(d => d.name === docName ? { ...d, file } : d);
        } else {
          return [...prev, { name: docName, url: '', file }];
        }
      } else {
        return prev.filter(d => d.name !== docName);
      }
    });
  }

  return (
    <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto max-w-4xl px-4 py-8">
            <Card className="shadow-2xl">
                <CardHeader>
                <p className="text-sm text-primary font-medium">Step 1 of 2</p>
                <CardTitle className="font-headline text-3xl">Apply for {role.name}</CardTitle>
                <CardDescription>Applying for a role in the {department.name} department. Fields marked with * are required.</CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form action={formAction} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="fullName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name *</FormLabel>
                                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                            <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Date of Birth *</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1930-01-01")} initialFocus />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                            <FormField control={form.control} name="gender" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Gender *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger><SelectValue placeholder="Select your gender" /></SelectTrigger></FormControl>
                                        <SelectContent>
                                            <SelectItem value="Male">Male</SelectItem>
                                            <SelectItem value="Female">Female</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                             <FormField control={form.control} name="nationality" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nationality *</FormLabel>
                                    <FormControl><Input placeholder="e.g. Canadian" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                             <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone Number *</FormLabel>
                                    <FormControl><Input type="tel" placeholder="+1 (555) 123-4567" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                             <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email Address *</FormLabel>
                                    <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                             <FormField control={form.control} name="address" render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                    <FormLabel>Full Address *</FormLabel>
                                    <FormControl><Textarea placeholder="123 Main St, Anytown, AT 12345" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                             <FormField control={form.control} name="educationLevel" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Highest Education Level *</FormLabel>
                                    <FormControl><Input placeholder="e.g. Bachelor's in Marketing" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                             <FormField control={form.control} name="yearsOfExperience" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Years of Professional Experience *</FormLabel>
                                    <FormControl><Input type="number" min="0" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                        </div>
                        
                        <div className="space-y-4">
                            <Label className="text-lg font-semibold">Required Documents</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {tailoredDocs.map(docName => (
                                    <FormItem key={docName}>
                                        <FormLabel>{docName}</FormLabel>
                                        <FormControl>
                                            <FileUpload docName={docName} onFileChange={handleFileChange} />
                                        </FormControl>
                                    </FormItem>
                                ))}
                            </div>
                        </div>

                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Submit Application"}
                        </Button>
                    </form>
                </Form>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
