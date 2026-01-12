import { notFound } from "next/navigation";
import Link from "next/link";
import { getRoleById, getDepartmentById } from "@/lib/data";
import { PublicLayout } from "@/components/layout/public-layout";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, FileText, Briefcase, Clock, Building, Shield, Plane, ArrowRight, UserCheck, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { RoleHeroActions } from "@/components/main/role-hero-actions";

const baseDocuments = [
  "Passport (valid 6+ months)",
  "National ID",
  "Birth Certificate",
  "Updated CV",
  "Passport-size Photo",
  "Police Clearance Certificate",
  "Medical Fitness Report",
];

type RolePageProps = {
  params: {
    roleId: string;
  };
};

export default function RolePage({ params }: RolePageProps) {
  const role = getRoleById(params.roleId);

  if (!role) {
    notFound();
  }

  const department = getDepartmentById(role.departmentId);

  return (
    <PublicLayout>
      <div id="printable-area">
        {/* Hero Section */}
        <section className="bg-secondary/50 py-12 md:py-20 text-center">
          <div className="container">
            <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4">
              {department && (
                <Badge variant="outline" className="mb-4 text-sm font-medium">
                  <department.icon className="mr-2 h-4 w-4" />
                  {department.name}
                </Badge>
              )}
               <Badge variant="secondary" className="mb-4 text-sm font-medium">
                  <DollarSign className="mr-2 h-4 w-4" />
                  {role.hourlyRate}/hr
              </Badge>
            </div>
            <h1 className="text-3xl md:text-6xl font-bold font-headline tracking-tight">{role.name}</h1>
            <p className="mt-4 text-lg text-muted-foreground">Location: International / Overseas</p>
            <RoleHeroActions roleId={role.id} />
          </div>
        </section>

        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-12">
              
              {/* Role Overview */}
              <section>
                <h2 className="text-3xl font-bold font-headline mb-4">Role Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{role.overview}</p>
              </section>

              {/* Key Responsibilities */}
              <section>
                <h2 className="text-3xl font-bold font-headline mb-4">Key Responsibilities</h2>
                <ul className="space-y-3">
                  {role.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-3 mt-1 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Required Qualifications */}
              <section>
                  <h2 className="text-3xl font-bold font-headline mb-6">Required Qualifications</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                      <Card>
                          <CardHeader>
                              <CardTitle className="text-lg">Education</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <p className="text-muted-foreground">{role.requirements.education}</p>
                          </CardContent>
                      </Card>
                       <Card>
                          <CardHeader>
                              <CardTitle className="text-lg">Experience</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <p className="text-muted-foreground">{role.requirements.experience}</p>
                          </CardContent>
                      </Card>
                       <Card>
                          <CardHeader>
                              <CardTitle className="text-lg">Skills</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <ul className="space-y-2 text-muted-foreground">
                                  {role.requirements.skills.map((skill, i) => <li key={i}>{skill}</li>)}
                              </ul>
                          </CardContent>
                      </Card>
                  </div>
              </section>

              {/* Required Documentation */}
              <section>
                <h2 className="text-3xl font-bold font-headline mb-4">Required Documentation</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Base Documents (Compulsory)</h3>
                    <ul className="space-y-2">
                      {baseDocuments.map((doc, index) => (
                        <li key={index} className="flex items-center text-muted-foreground">
                          <FileText className="h-4 w-4 mr-3 shrink-0 text-primary/70" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                   {role.specificDocuments.length > 0 && (
                      <div>
                          <h3 className="font-semibold text-lg mb-3">Role-Specific Documents</h3>
                          <ul className="space-y-2">
                          {role.specificDocuments.map((doc, index) => (
                              <li key={index} className="flex items-center text-muted-foreground">
                                  <FileText className="h-4 w-4 mr-3 shrink-0 text-primary/70" />
                                  {doc}
                              </li>
                          ))}
                          </ul>
                      </div>
                  )}
                </div>
              </section>
              
              {/* Application Flow Preview */}
              <section>
                <h2 className="text-3xl font-bold font-headline mb-6 text-center">Application Process</h2>
                <div className="flex flex-col sm:flex-row justify-between items-center relative max-w-3xl mx-auto gap-4 sm:gap-0">
                  <div className="absolute left-0 top-1/2 w-full h-0.5 bg-border -translate-y-1/2 hidden sm:block"></div>
                  {['Choose Role', 'Upload Documents', 'Submit', 'Admin Review'].map((step, index) => (
                    <div key={index} className="z-10 text-center w-full sm:w-auto">
                      <div className="w-12 h-12 rounded-full bg-secondary border-2 border-primary/50 flex items-center justify-center mx-auto mb-2 text-primary">
                        {index + 1}
                      </div>
                      <p className="text-xs text-muted-foreground font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </section>

            </div>

            {/* Sticky Sidebar */}
            <aside className="md:col-span-1" id="non-printable-sidebar">
              <div className="sticky top-24 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Employment Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <InfoItem icon={Briefcase} label="Contract Type" value={role.employmentDetails.contractType} />
                    <InfoItem icon={Clock} label="Working Hours" value={role.employmentDetails.workingHours} />
                    <InfoItem icon={UserCheck} label="Overtime" value={role.employmentDetails.overtime} />
                    <InfoItem icon={Building} label="Accommodation" value={role.employmentDetails.accommodation} />
                    <InfoItem icon={Shield} label="Insurance" value={role.employmentDetails.insurance} />
                    <InfoItem icon={Plane} label="Travel Support" value={role.employmentDetails.travelSupport} />
                  </CardContent>
                </Card>
                <Link href={`/apply/${role.id}`} className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
                    Proceed to Application
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-5 h-5 text-muted-foreground mt-0.5" />
      <div>
        <p className="font-medium">{label}</p>
        <p className="text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}
