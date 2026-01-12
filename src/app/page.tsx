import { PublicLayout } from "@/components/layout/public-layout";
import { HeroSection } from "@/components/main/hero-section";
import { DepartmentGrid } from "@/components/main/department-grid";
import { HowItWorks } from "@/components/main/how-it-works";
import { Separator } from "@/components/ui/separator";
import { JobSearch } from "@/components/main/job-search";

export default function Home() {
  return (
    <PublicLayout>
      <div className="flex flex-col">
        <HeroSection />
        <main className="container mx-auto px-4 py-12 md:py-16">
          <section id="departments" className="scroll-mt-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Explore Job Openings</h2>
              <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                Search for a specific role or browse by department.
              </p>
            </div>
            <JobSearch />
            <DepartmentGrid />
          </section>
          <Separator className="my-12 md:my-20" />
          <HowItWorks />
        </main>
      </div>
    </PublicLayout>
  );
}
