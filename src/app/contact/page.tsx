import { PublicLayout } from "@/components/layout/public-layout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <PublicLayout>
      <div className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline">Contact Us</h1>
          <p className="mt-2 text-muted-foreground">We're here to help. Reach out to us with any questions or inquiries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Contact Information</CardTitle>
                <CardDescription>Our official channels for communication.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <InfoItem icon={MapPin} label="Office Address" value="123 Job Seeker Lane, Capital City, Nationland" />
                <InfoItem icon={Phone} label="Phone Number" value="+1 (555) 010-2030" />
                <InfoItem icon={Mail} label="Official Email" value="contact@globalcareers.portal" />
                <InfoItem icon={Clock} label="Office Hours" value="Monday - Friday, 9:00 AM - 5:00 PM" />
              </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Find Us</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video w-full bg-muted rounded-md overflow-hidden">
                        {/* In a real application, you would embed a Google Map here */}
                        <img src="https://picsum.photos/seed/map/600/400" alt="Map placeholder" className="w-full h-full object-cover" />
                    </div>
                </CardContent>
            </Card>

          </div>

          <Card className="p-4 sm:p-6">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Send a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="e.g., Question about application process" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your message here..." rows={5} />
                </div>
                <Button type="submit" className="w-full">Send Message</Button>
                <p className="text-xs text-center text-muted-foreground pt-2">We typically respond within 24-48 working hours.</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) {
  return (
    <div className="flex items-start gap-4">
      <Icon className="w-6 h-6 text-primary mt-1" />
      <div>
        <p className="font-semibold">{label}</p>
        <p className="text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}