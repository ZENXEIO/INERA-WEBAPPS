'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function ApplyForm() {
  const applyLink = "https://docs.google.com/forms/d/e/1FAIpQLSe5NNfFeDHy3rNOoZRjYmUdm0qEwenKR4uiY3r0qNvVESYrtQ/viewform?usp=sharing&ouid=114485084984523451640";

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/careers">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Careers
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="pt-8">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
              Careers in INERA software
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We connect people, skills, and businesses around the nation, creating successful careers within our own organization and beyond.
            </p>
          </div>
          <div>
            <Card className="bg-secondary/30">
              <CardHeader>
                <CardTitle>Apply Now</CardTitle>
                <CardDescription>
                  To apply for an internship position, please fill out our application form. We look forward to hearing from you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild size="lg" className="w-full sm:w-auto">
                   <a href={applyLink} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-5 w-5" />
                    Apply
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
