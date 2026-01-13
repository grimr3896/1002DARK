'use client';

import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplicationView } from "@/components/admin/application-view";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Suspense, use } from "react";
import { Skeleton } from "@/components/ui/skeleton";

type ApplicationPageProps = {
  params: Promise<{
    applicationId: string;
  }>;
};

export default function ApplicationPage({ params }: ApplicationPageProps) {
  const { applicationId } = use(params);

  if (!applicationId) {
    notFound();
  }

  return (
    <div className="space-y-6">
        <Button variant="ghost" asChild>
            <Link href="/admin/dashboard">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>
        <Suspense fallback={<Skeleton className="w-full h-[500px]" />}>
            <ApplicationView applicationId={applicationId} />
        </Suspense>
    </div>
  );
}
