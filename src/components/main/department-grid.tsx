import Link from "next/link";
import { getDepartments } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export function DepartmentGrid() {
  const departments = getDepartments();

  return (
    <section id="departments" className="scroll-mt-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Explore by Department</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          From hospitality to technology, find the perfect role that matches your skills and passion.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {departments.map((dept) => (
          <Link href={`/departments/${dept.id}`} key={dept.id} className="group">
            <Card className="h-full transform transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl bg-card/50 hover:bg-card">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-md bg-accent/20 text-accent-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <dept.icon className="w-6 h-6" />
                </div>
                <CardTitle className="font-headline text-lg">{dept.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{dept.description}</CardDescription>
                <div className="mt-4 flex items-center text-sm font-semibold text-primary group-hover:text-accent-foreground">
                  View Jobs
                  <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
