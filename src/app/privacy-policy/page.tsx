import { PublicLayout } from "@/components/layout/public-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <div className="bg-secondary/50">
        <div className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">Privacy Policy</h1>
            <p className="mt-2 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
          
          <Card className="p-4 md:p-6">
            <CardContent className="prose prose-zinc dark:prose-invert max-w-none text-muted-foreground space-y-4">
              <p>
                Global Careers Portal ("we," "us," or "our") is committed to protecting the privacy of our users. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
              </p>
              
              <h2 className="text-xl font-semibold text-foreground pt-4">1. Information We Collect</h2>
              <p>
                We may collect personal identification information from you in various ways, including, but not limited to, when you visit our site, register on the site, fill out an application, and in connection with other activities, services, features, or resources we make available. We may collect the following information:
              </p>
              <ul>
                <li><strong>Personal Data:</strong> Name, email address, phone number, address, date of birth, nationality.</li>
                <li><strong>Professional Data:</strong> CV/resume, employment history, educational background, professional qualifications, and documents required for job applications (e.g., passports, certificates).</li>
              </ul>
              
              <h2 className="text-xl font-semibold text-foreground pt-4">2. How We Use Your Information</h2>
              <p>
                We use the information we collect for the following purposes:
              </p>
              <ul>
                <li>To process your job applications and match you with potential employers.</li>
                <li>To communicate with you about your application status and other opportunities.</li>
                <li>To provide and improve our recruitment services.</li>
                <li>To comply with legal and regulatory obligations.</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground pt-4">3. Data Protection</h2>
              <p>
                We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, username, password, transaction information, and data stored on our site.
              </p>
              
              <h2 className="text-xl font-semibold text-foreground pt-4">4. Sharing Your Personal Information</h2>
              <p>
                We do not sell, trade, or rent your personal identification information to others. We may share your information with prospective employers for the purpose of your job application, but only with your consent. We may also use third-party service providers to help us operate our business and the site, such as sending out newsletters or surveys.
              </p>
              
              <h2 className="text-xl font-semibold text-foreground pt-4">5. Your Acceptance of These Terms</h2>
              <p>
                By using this Site, you signify your acceptance of this policy. If you do not agree to this policy, please do not use our Site. Your continued use of the Site following the posting of changes to this policy will be deemed your acceptance of those changes.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}