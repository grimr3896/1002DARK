import Link from "next/link";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return (
    <PublicLayout>
      <div className="container mx-auto flex min-h-[calc(100vh-13rem)] items-center justify-center px-4 py-12">
        <Card className="max-w-lg text-center shadow-lg">
          <CardHeader className="items-center">
            <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
            <CardTitle className="font-headline text-3xl">Application Submitted!</CardTitle>
            <CardDescription className="pt-2">
              Thank you for applying. We have received your application and will review it shortly. You will be notified of the outcome via email.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}
