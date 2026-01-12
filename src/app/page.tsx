import { PublicLayout } from "@/components/layout/public-layout";
import { HeroSection } from "@/components/main/hero-section";
import { DepartmentGrid } from "@/components/main/department-grid";
import { HowItWorks } from "@/components/main/how-it-works";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <PublicLayout>
      <div className="flex flex-col">
        <HeroSection />
        <main className="container mx-auto px-4 py-12 md:py-16">
          <DepartmentGrid />
          <Separator className="my-12 md:my-20" />
          <HowItWorks />
        </main>
      </div>
    </PublicLayout>
  );
}
