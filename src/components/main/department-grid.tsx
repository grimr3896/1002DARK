import Link from "next/link";
import Image from "next/image";
import { getDepartments } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function DepartmentGrid() {
  const departments = getDepartments();

  return (
    <>
      <div className="text-center my-12">
        <h3 className="text-2xl font-bold font-headline">Or Browse by Department</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {departments.map((dept) => {
          const image = PlaceHolderImages.find(img => img.id === `dept-${dept.id}`);
          return (
            <Link href={`/departments/${dept.id}`} key={dept.id} className="group">
              <Card className="h-full flex flex-col overflow-hidden transform transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl bg-card/50 hover:bg-card">
                {image && (
                  <div className="relative h-40 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-md bg-accent/20 text-accent-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <dept.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-headline text-lg">{dept.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <CardDescription className="flex-grow">{dept.description}</CardDescription>
                  <div className="mt-4 flex items-center text-sm font-semibold text-primary">
                    View Jobs
                    <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </>
  );
}
