import Link from "next/link";
import { notFound } from "next/navigation";
import { getDepartmentById, getRolesByDepartment } from "@/lib/data";
import { PublicLayout } from "@/components/layout/public-layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type DepartmentPageProps = {
  params: {
    departmentId: string;
  };
};

export default function DepartmentPage({ params }: DepartmentPageProps) {
  const department = getDepartmentById(params.departmentId);
  const roles = getRolesByDepartment(params.departmentId);

  if (!department) {
    notFound();
  }

  return (
    <PublicLayout>
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <Button variant="ghost" asChild className="mb-8">
            <Link href="/#departments">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Departments
            </Link>
        </Button>
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 rounded-md bg-accent text-accent-foreground">
            <department.icon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-bold font-headline">{department.name}</h1>
            <p className="mt-1 text-muted-foreground">{department.description}</p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold font-headline mb-4">Available Roles</h2>
          {roles.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {roles.map((role) => (
                <AccordionItem value={role.id} key={role.id}>
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <span>{role.name}</span>
                      <Badge variant="secondary">€{role.hourlyRate}/hr</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2">
                    <p className="text-muted-foreground mb-4">{role.overview}</p>
                    <Button asChild>
                      <Link href={`/roles/${role.id}`}>View Details & Apply</Link>
                    </Button>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-muted-foreground">No roles are currently available in this department. Please check back later.</p>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
