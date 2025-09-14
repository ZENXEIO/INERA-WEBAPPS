'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function AboutUsSection() {
  const customClipPath = 'polygon(5% 0, 95% 0, 100% 10%, 100% 90%, 95% 100%, 5% 100%, 0 90%, 0 10%)';

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        src="/background-video.mp4"
      >
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/80 -z-10" />
      
      <section className="flex-1 flex items-center justify-center p-4 w-full">
        <div className="w-full max-w-5xl mx-auto" style={{ transform: 'translate(5%, 0%)' }}>
            <Card
              className="bg-black/40 backdrop-blur-sm border-2 border-primary/20 shadow-2xl shadow-primary/10"
              style={{ clipPath: customClipPath }}
            >
              <CardContent className="py-2 px-10">
                <div className="text-left space-y-4 prose prose-lg dark:prose-invert max-w-none mx-auto text-slate-300">
                  <div>
                    <h2 className="text-2xl font-semibold text-white mb-3">What is Inera Software?</h2>
                    <p className="text-base">
                      INERA Software supercharges decision-making with one-click, AI-powered intelligence — turning complex data into instant, actionable insights so businesses can think faster, act smarter, and grow without limits.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-white mb-3">Our Current Working Office:</h2>
                    <address className="not-italic text-base">
                      <strong>INERA SOFTWARE Pvt. Ltd.</strong><br />
                      Corporate Office At – Jnana Sangam,<br />
                      Visvesvaraya Research & Innovation Foundation (VRIF),<br />
                      Silver Jubilee Bhavan,<br />
                      Visvesvaraya Technological University,<br />
                      Belagavi – 590018, Karnataka, India.
                    </address>
                  </div>

                  <p className="text-center text-base mt-6">
                    Feel free to visit us for collaborations, consultations, and AI-powered solutions that accelerate your business growth!
                  </p>
                </div>
              </CardContent>
            </Card>
        </div>
        <div className="absolute top-8 left-4 sm:left-6 lg:left-8 z-20">
          <Button asChild variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/50">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
