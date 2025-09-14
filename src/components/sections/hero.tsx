import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { PlayCircle, Rocket } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh]">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight mb-4 drop-shadow-md text-white">
          Intelligence at the speed of thought
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-slate-200 mb-8 drop-shadow">
          We provide AI-powered analytics and insights for the modern business landscape.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg">
            <Link href="#video-section">
              <PlayCircle className="mr-2 h-5 w-5" />
              Watch Video to Know Us
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#prototype-section">
              <Rocket className="mr-2 h-5 w-5" />
              Try Prototype
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
