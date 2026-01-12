import { StatsCards } from "@/components/admin/stats-cards";
import { ApplicationsTable } from "@/components/admin/applications-table";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of all job applications.
        </p>
      </div>
      <Suspense fallback={<Skeleton className="h-24 w-full" />}>
        <StatsCards />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <ApplicationsTable />
      </Suspense>
    </div>
  );
}
