'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useActionState } from 'react';

import type { Role } from '@/lib/types';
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
  departmentName: string;
}

const formSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  dateOfBirth: z.date({ required_error: 'Date of birth is required.' }),
  gender: z.string({ required_error: 'Please select a gender.' }),
  nationality: z.string().min(2, { message: 'Nationality is required.' }),
  phone: z.string().min(5, { message: 'A valid phone number is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  address: z.string().min(10, { message: 'Full address is required.' }),
  educationLevel: z.string().min(3, { message: 'Highest level of education is required.' }),
  yearsOfExperience: z.coerce.number().min(0, { message: 'Years of experience cannot be negative.' }),
});

const baseDocuments = [
  "Passport (valid 6+ months)",
  "National ID",
  "Birth Certificate",
  "Updated CV",
  "Passport-size Photo",
  "Police Clearance Certificate",
  "Medical Fitness Report",
];

type DocumentFile = {
  name: string;
  file: File | null;
};

export function ApplicationForm({ role, departmentName }: ApplicationFormProps) {
  const [documents, setDocuments] = useState<DocumentFile[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  const [state, formAction, isSubmitting] = useActionState(submitApplication, null);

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

  const allRequiredDocs = [...baseDocuments];

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const missingDocs = allRequiredDocs.filter(
      docName => !documents.some(doc => doc.name === docName && doc.file)
    );

    if (missingDocs.length > 0) {
      toast({
        title: "Missing Compulsory Documents",
        description: `Please upload all required documents: ${missingDocs.join(', ')}`,
        variant: "destructive",
      });
      return;
    }
    
    const formData = new FormData(event.currentTarget);
    documents.forEach((doc, index) => {
        if (doc.file) {
            formData.append(`documents[${index}][name]`, doc.name);
            formData.append(`documents[${index}][file]`, doc.file);
        }
    });

    // Add role and department info
    formData.append('roleId', role.id);
    formData.append('departmentId', role.departmentId);
    formData.append('roleName', role.name);
    formData.append('departmentName', departmentName);
    
    // Format date for server action
    const dob = form.getValues('dateOfBirth');
    if (dob) {
      formData.set('dateOfBirth', format(dob, 'yyyy-MM-dd'));
    }

    formAction(formData);
  };
  
  React.useEffect(() => {
    if (state?.success) {
      toast({
        title: "Application Submitted!",
        description: "We have received your application and will be in touch soon.",
      });
      router.push('/apply/success');
    } else if (state?.message && !state.success) {
      toast({
        title: "Submission Failed",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, router, toast]);

  function handleFileChange(docName: string, file: File | null) {
    setDocuments(prev => {
      const existingIndex = prev.findIndex(d => d.name === docName);
      if (file) {
        const newDoc = { name: docName, file };
        if (existingIndex > -1) {
          const newDocs = [...prev];
          newDocs[existingIndex] = newDoc;
          return newDocs;
        } else {
          return [...prev, newDoc];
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
            <CardDescription>Applying for a role in the {departmentName} department. Fields marked with * are required.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(() => handleFormSubmit(event as any))} className="space-y-8">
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
                      <FormLabel>Years of Professional Experience</FormLabel>
                      <FormControl><Input type="number" min="0" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}/>
                </div>
                
                <div className="space-y-4">
                  <Label className="text-lg font-semibold">Base Documents (Compulsory)</Label>
                  <p className="text-sm text-muted-foreground">All documents listed below are compulsory for your application to be considered.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {baseDocuments.map(docName => (
                      <FormItem key={docName}>
                        <FormLabel>{docName} *</FormLabel>
                        <FormControl>
                          <FileUpload docName={docName} onFileChange={handleFileChange} />
                        </FormControl>
                      </FormItem>
                    ))}
                  </div>
                </div>

                {role.specificDocuments.length > 0 && (
                   <div className="space-y-4">
                    <Label className="text-lg font-semibold">Role-Specific Documents (Optional)</Label>
                     <p className="text-sm text-muted-foreground">These documents are recommended but not compulsory for this role.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {role.specificDocuments.map(docName => (
                        <FormItem key={docName}>
                          <FormLabel>{docName}</FormLabel>
                          <FormControl>
                            <FileUpload docName={docName} onFileChange={handleFileChange} />
                          </FormControl>
                        </FormItem>
                      ))}
                    </div>
                  </div>
                )}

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
