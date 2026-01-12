import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative z-10 max-w-4xl px-4 text-white">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
          Find Your Next Global Opportunity
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/90">
          Explore a wide range of job openings from leading companies around the world. Your dream career is just a click away.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="#departments">Explore Departments</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
