'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';


export function AboutUsSection() {
  const bgImage = PlaceHolderImages.find(p => p.id === 'about-us-background');

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover -z-20"
          data-ai-hint={bgImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/70 -z-10" />
      
      <div className="absolute top-8 left-4 sm:left-6 lg:left-8 z-20">
        <Button asChild variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/50">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>

      <section className="w-full max-w-4xl mx-auto">
          <Card
            className="bg-black/30 backdrop-blur-md border border-primary/20 shadow-2xl shadow-primary/10 rounded-xl"
          >
            <CardContent className="p-8 md:p-12">
              <div className="text-left space-y-8 prose prose-lg dark:prose-invert max-w-none mx-auto text-slate-200">
                <div>
                  <h2 className="text-3xl font-bold font-headline text-white mb-4 tracking-tight">What is Inera Software all about</h2>
                  <p className="text-base leading-relaxed">
                    INERA Software supercharges decision-making with one-click, AI-powered intelligence — turning complex data into instant, actionable insights so businesses can think faster, act smarter, and grow without limits.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold font-headline text-white mb-4 tracking-tight">Our Current Working Office:</h2>
                  <address className="not-italic text-base leading-relaxed">
                    <strong>INERA SOFTWARE Pvt. Ltd.</strong><br />
                    Corporate Office At – Jnana Sangam,<br />
                    Visvesvaraya Research & Innovation Foundation (VRIF),<br />
                    Silver Jubilee Bhavan,<br />
                    Visvesvaraya Technological University,<br />
                    Belagavi – 590018, Karnataka, India.
                  </address>
                </div>

                <p className="text-center text-base mt-6 pt-6 border-t border-white/20">
                  Feel free to visit us for collaborations, consultations, and AI-powered solutions that accelerate your business growth!
                </p>
              </div>
            </CardContent>
          </Card>
      </section>
    </div>
  );
}
