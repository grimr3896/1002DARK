
'use client';

import { useState, useEffect, use } from 'react';
import { notFound } from 'next/navigation';
import type { Application } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Download, File as FileIcon, User, Briefcase, Mail, Phone, Globe, Calendar, GraduationCap, Clock, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useDocument } from 'react-firebase-hooks/firestore';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { Skeleton } from '../ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { mockApplications } from '@/lib/mock-data';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

type Status = "Pending" | "Approved" | "Rejected";

export function ApplicationView({ applicationId }: { applicationId: string }) {
  const [status, setStatus] = useState<Status>('Pending');
  const [notes, setNotes] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const { toast } = useToast();

  const isMock = applicationId.startsWith('mock-');

  const [snapshot, loading, error] = useDocument(
    isMock ? undefined : doc(db, `applications/${applicationId}`)
  );

  const application: Application | null = isMock 
    ? mockApplications.find(app => app.id === applicationId) as Application || null
    : snapshot ? {
        id: snapshot.id,
        ...snapshot.data(),
        submittedAt: snapshot.data()?.submittedAt?.toDate(),
      } as Application : null;

  useEffect(() => {
    if (application) {
      setStatus(application.status);
      setNotes(application.adminNotes || '');
    }
  }, [application]);

  if (loading && !isMock) {
    return (
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
        <div className="md:col-span-1">
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }
  
  if (error) {
    return <p className="text-destructive">Error: {error.message}</p>;
  }

  if (!application) {
    notFound();
    return null;
  }
  
  const handleStatusUpdate = async () => {
    if (isMock) {
        toast({ title: "Demo Mode", description: "This is a mock application. Status cannot be updated." });
        return;
    }
    setIsUpdating(true);
    try {
      const appRef = doc(db, 'applications', applicationId);
      await updateDoc(appRef, {
        status: status,
        adminNotes: notes
      });
      toast({ title: "Success", description: "Application updated successfully." });
    } catch (e) {
      console.error(e);
      toast({ title: "Error", description: "Failed to update application.", variant: "destructive" });
    } finally {
      setIsUpdating(false);
    }
  };
  
  const handleZipDownload = async () => {
    if (!application?.documents || application.documents.length === 0) {
      toast({
        title: "No Documents",
        description: "There are no documents to download for this applicant.",
        variant: "destructive"
      });
      return;
    }

    setIsZipping(true);
    toast({ title: "Preparing ZIP...", description: "Please wait while we collect and compress the files." });

    try {
      const zip = new JSZip();
      const folderName = `${application.fullName.replace(/\s/g, '_')}_${application.roleName.replace(/\s/g, '_')}`;
      const folder = zip.folder(folderName);
      
      if(!folder){
        throw new Error("Could not create zip folder");
      }

      const filePromises = application.documents.map(async (doc) => {
        // In a real app, you might need to handle CORS for fetching files from storage.
        // For Firebase Storage, ensure your CORS settings allow requests from your app's domain.
        const response = await fetch(doc.url);
        if (!response.ok) {
          throw new Error(`Failed to fetch ${doc.fileName || doc.name}`);
        }
        const blob = await response.blob();
        folder.file(doc.fileName || doc.name, blob);
      });

      await Promise.all(filePromises);

      zip.generateAsync({ type: "blob" }).then((content) => {
        saveAs(content, `${folderName}.zip`);
        toast({ title: "Download Started", description: "Your ZIP file is being downloaded." });
      });

    } catch (e) {
      console.error(e);
      toast({
        title: "ZIP Creation Failed",
        description: (e as Error).message || "An error occurred while creating the ZIP file.",
        variant: "destructive"
      });
    } finally {
      setIsZipping(false);
    }
  };


  const statusVariant = application.status === 'Approved' ? 'default' : application.status === 'Rejected' ? 'destructive' : 'secondary';
  
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center justify-between">
              <span>{application.fullName}</span>
              <Badge variant={statusVariant}>{application.status}</Badge>
            </CardTitle>
            <CardDescription>
                Applied for {application.roleName} in {application.departmentName} on {application.submittedAt ? format(new Date(application.submittedAt), 'PPP') : 'N/A'}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-6">
            <InfoItem icon={User} label="Gender" value={application.gender} />
            <InfoItem icon={Calendar} label="Date of Birth" value={format(new Date(application.dateOfBirth), 'PPP')} />
            <InfoItem icon={Globe} label="Nationality" value={application.nationality} />
            <InfoItem icon={Phone} label="Phone" value={application.phone} />
            <InfoItem icon={Mail} label="Email" value={application.email} />
            <InfoItem icon={GraduationCap} label="Education" value={application.educationLevel} />
            <InfoItem icon={Clock} label="Experience" value={`${application.yearsOfExperience} years`} />
             <div className="sm:col-span-2">
                <InfoItem icon={Briefcase} label="Address" value={application.address} />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Uploaded Documents</CardTitle>
            <CardDescription>All documents submitted by the applicant are available for download in their original format.</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            {application.documents?.map((doc, index) => (
              <div key={doc.path || index} className="flex items-center justify-between p-3 border rounded-md bg-secondary/50">
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileIcon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <span className="font-medium truncate" title={doc.fileName || doc.name}>{doc.fileName || doc.name}</span>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <a href={doc.url} download target="_blank" rel="noopener noreferrer"><Download className="w-5 h-5" /></a>
                </Button>
              </div>
            ))}
             {(!application.documents || application.documents.length === 0) && (
              <p className="text-muted-foreground col-span-2 text-center py-4">No documents were uploaded for this application.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Admin Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="status">Update Status</Label>
              <Select value={status} onValueChange={(value: Status) => setStatus(value)}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Set status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="notes">Admin Notes</Label>
              <Textarea 
                id="notes" 
                placeholder="Add internal comments..." 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={5}
              />
            </div>
            <Separator />
            <Button className="w-full" onClick={handleStatusUpdate} disabled={isUpdating}>
              {isUpdating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : 'Save Changes'}
            </Button>
            <Button variant="outline" className="w-full" onClick={handleZipDownload} disabled={isZipping}>
              {isZipping ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Zipping...</> : "Download All as ZIP"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-5 h-5 text-muted-foreground mt-1" />
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
