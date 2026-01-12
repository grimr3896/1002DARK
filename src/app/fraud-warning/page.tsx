import { PublicLayout } from "@/components/layout/public-layout";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert, MailCheck, PhoneCall, HandCoins } from "lucide-react";

export default function FraudWarningPage() {
  return (
    <PublicLayout>
      <div className="bg-destructive/5">
        <div className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
          <div className="text-center mb-12">
            <ShieldAlert className="w-16 h-16 mx-auto text-destructive mb-4" />
            <h1 className="text-4xl font-bold font-headline text-destructive">Anti-Scam & Fraud Warning</h1>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Your security is our priority. Please read this important information to protect yourself from recruitment scams.</p>
          </div>

          <div className="space-y-6">
            <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
              <HandCoins className="h-5 w-5 !text-destructive" />
              <AlertTitle className="font-bold">We Do Not Request Payment</AlertTitle>
              <AlertDescription>
                Global Careers Portal will <strong>NEVER</strong> ask you for payment to apply for a job, attend an interview, or secure a position. Our fees are paid by employers, not candidates. Be wary of anyone demanding money on our behalf.
              </AlertDescription>
            </Alert>
            
            <Alert className="border-primary/50 bg-primary/10">
              <MailCheck className="h-5 w-5 !text-primary" />
              <AlertTitle className="font-bold">Official Communication Channels</AlertTitle>
              <AlertDescription>
                All official communication from our team will come from an email address ending in <strong>@globalcareers.portal</strong>. We will never use public email services like Gmail, Yahoo, or Hotmail for official correspondence.
              </AlertDescription>
            </Alert>
            
             <Alert className="border-primary/50 bg-primary/10">
              <PhoneCall className="h-5 w-5 !text-primary" />
              <AlertTitle className="font-bold">Verify Phone Numbers</AlertTitle>
              <AlertDescription>
                Our official phone number for candidate communication is <strong>+1 (555) 010-2030</strong>. If you are contacted from a different number and feel suspicious, please end the call and contact us directly through our official channels.
              </AlertDescription>
            </Alert>

            <div className="pt-8 text-center text-muted-foreground">
                <h2 className="text-xl font-semibold text-foreground mb-2">What To Do If You Are Suspicious</h2>
                <p>If you suspect that you have been contacted by someone impersonating Global Careers Portal, please do not provide any personal information or payment. Instead, report it to us immediately by emailing <a href="mailto:contact@globalcareers.portal" className="text-primary font-medium hover:underline">contact@globalcareers.portal</a>.</p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}