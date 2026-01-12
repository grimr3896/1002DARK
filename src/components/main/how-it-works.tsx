import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const steps = [
  {
    step: 1,
    title: 'Browse & Select',
    description: 'Explore diverse job departments and find the role that’s right for you.',
    imageId: 'how-it-works-1',
  },
  {
    step: 2,
    title: 'Apply Online',
    description: 'Fill out our smart application form and upload your documents securely.',
    imageId: 'how-it-works-2',
  },
  {
    step: 3,
    title: 'Get Reviewed',
    description: 'Our team reviews your application, and you get notified of the outcome.',
    imageId: 'how-it-works-3',
  },
];

export function HowItWorks() {
  return (
    <section>
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">A Simple Path to Your New Career</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Our streamlined process makes applying for international jobs easier than ever.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step) => {
          const image = PlaceHolderImages.find(img => img.id === step.imageId);
          return (
            <Card key={step.step} className="text-center">
              {image && (
                 <div className="relative h-48 w-full">
                    <Image 
                        src={image.imageUrl} 
                        alt={image.description}
                        fill
                        className="rounded-t-lg object-cover"
                        data-ai-hint={image.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                 </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline">
                  <span className="text-primary mr-2">Step {step.step}:</span>
                  {step.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
