'use client';

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export function RoleHeroActions({ roleId }: { roleId: string }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
      <Link href={`/apply/${roleId}`} className={cn(buttonVariants({ size: "lg" }))}>
        Apply for This Role
      </Link>
      <Button size="lg" variant="outline" onClick={handlePrint}>
        <FileText className="mr-2 h-4 w-4" />
        Download Role Summary
      </Button>
    </div>
  );
}
