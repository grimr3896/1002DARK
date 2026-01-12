import type { Role } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

interface JobDetailsProps {
  role: Role;
}

export function JobDetails({ role }: JobDetailsProps) {
  return (
    <div className="bg-secondary/50">
      <div className="container mx-auto max-w-4xl px-4 py-16">
        <div className="text-center mb-8">
            <p className="text-sm text-primary font-medium">Step 2 of 2</p>
            <h2 className="text-3xl font-bold font-headline">Review Job Details</h2>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Job Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{role.description}</p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Key Responsibilities</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                    {role.responsibilities.map((item, index) => (
                        <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 shrink-0" />
                            <span className="text-muted-foreground">{item}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                    {role.requirements.map((item, index) => (
                        <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 shrink-0" />
                            <span className="text-muted-foreground">{item}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
