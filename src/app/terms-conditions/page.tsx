import { PublicLayout } from "@/components/layout/public-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function TermsAndConditionsPage() {
  return (
    <PublicLayout>
      <div className="bg-secondary/50">
        <div className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">Terms & Conditions</h1>
            <p className="mt-2 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <Card className="p-4 md:p-6">
            <CardContent className="prose prose-zinc dark:prose-invert max-w-none text-muted-foreground space-y-4">
              <p>
                Please read these terms and conditions carefully before using our website and services.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">1. Use of Website</h2>
              <p>
                The content and services provided on this website are for your personal and non-commercial use, related to your job search. You agree not to misuse the website or its content for any unlawful purpose.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">2. Application Rules</h2>
              <p>
                By submitting an application, you confirm that all information provided is true, accurate, and complete. Any false or misleading information may result in the rejection of your application or termination of employment if discovered later. You are responsible for ensuring you meet the requirements for any role you apply for.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">3. No Guarantee of Placement</h2>
              <p>
                Global Careers Portal acts as an intermediary between job candidates and employers. We do not guarantee employment or job placement. The final hiring decision rests solely with the employer. Our service is to facilitate the connection and recruitment process.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">4. Limitation of Liability</h2>
              <p>
                We are not responsible for any disputes, damages, or losses arising from your interaction with employers found through our platform. While we strive to work with verified employers, we are not liable for the actions or inactions of any third party.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">5. Intellectual Property</h2>
              <p>
                All content on this site, including text, graphics, logos, and software, is the property of Global Careers Portal or its content suppliers and protected by international copyright laws.
              </p>
              
              <h2 className="text-xl font-semibold text-foreground pt-4">6. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms and conditions at any time. We will notify users of any changes by updating the date at the top of this page. Your continued use of the site after such changes constitutes your acceptance of the new terms.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}