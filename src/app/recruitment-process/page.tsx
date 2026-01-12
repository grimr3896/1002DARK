import { PublicLayout } from "@/components/layout/public-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FileText, UserCheck, Briefcase, ListChecks, CheckCircle } from "lucide-react";

const processSteps = [
  {
    step: 1,
    title: "Online Application",
    description: "Candidates apply through our website by submitting their CV and required personal details for a specific role.",
    icon: FileText
  },
  {
    step: 2,
    title: "Shortlisting",
    description: "Our recruitment team carefully reviews all applications to match candidates' qualifications with employer requirements.",
    icon: ListChecks
  },
  {
    step: 3,
    title: "Interview Stage",
    description: "Shortlisted candidates are contacted to schedule an interview, which may be conducted online or in person.",
    icon: UserCheck
  },
  {
    step: 4,
    title: "Documentation & Verification",
    description: "Successful candidates receive guidance on submitting all necessary documentation, which we verify for authenticity.",
    icon: CheckCircle
  },
  {
    step: 5,
    title: "Final Placement",
    description: "Once all checks are complete, the candidate is officially placed with the employer and receives their contract.",
    icon: Briefcase
  },
];

export default function RecruitmentProcessPage() {
  return (
    <PublicLayout>
      <div className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline">Our Recruitment Process</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">A transparent, step-by-step guide to how we connect talent with opportunity.</p>
        </div>

        <div className="space-y-8">
          {processSteps.map((item) => (
            <Card key={item.step} className="flex flex-col md:flex-row items-start overflow-hidden">
              <div className="p-6 bg-primary/10 flex items-center justify-center md:w-32">
                <item.icon className="w-10 h-10 text-primary" />
              </div>
              <div className="flex-1">
                <CardHeader>
                  <CardTitle className="font-headline">
                    <span className="text-primary">Step {item.step}:</span> {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
        
        <Alert className="mt-12 border-primary/50">
          <AlertTitle className="font-bold">Important Notice</AlertTitle>
          <AlertDescription>
            We do not guarantee placement for any applicant. Selection is based strictly on candidate qualifications and the final decision of the employer. Our role is to facilitate a fair and transparent connection between both parties.
          </AlertDescription>
        </Alert>

      </div>
    </PublicLayout>
  );
}