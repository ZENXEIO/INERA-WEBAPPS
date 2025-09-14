'use client';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function WhatWeDoSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-foreground mb-6">
            Connecting Ideas. Creating Impact. It's what we do.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            From the very beginning, INERA Software has been about building meaningful connections—between technology and people, between ideas and innovation, and between talent and opportunity. With our clients, our interns, and our communities, we foster growth and transformation. By connecting visionaries and changemakers, we are shaping the future—creating success, wealth, and a better quality of life for all associated with us.
          </p>
        </div>
      </div>
    </section>
  );
}
