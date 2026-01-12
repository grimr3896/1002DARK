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
            <CardTitle className="font-headline text-2xl">Role Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{role.overview}</p>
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
                    <CardTitle className="font-headline text-2xl">Qualifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Education</h3>
                        <p className="text-muted-foreground">{role.requirements.education}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2">Experience</h3>
                        <p className="text-muted-foreground">{role.requirements.experience}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2">Skills</h3>
                        <ul className="space-y-2">
                        {role.requirements.skills.map((skill, index) => (
                             <li key={index} className="flex items-start">
                                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 shrink-0" />
                                <span className="text-muted-foreground">{skill}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
