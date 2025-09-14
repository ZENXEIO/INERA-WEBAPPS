'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

export function LetterOfIntent() {
  const loiImage = PlaceHolderImages.find(p => p.id === 'loi-image');
  const [calendarLink, setCalendarLink] = useState('');

  useEffect(() => {
    const generateGoogleCalendarLink = () => {
      const title = encodeURIComponent('Call with INERA Software');
      const details = encodeURIComponent('A 30-minute introductory call to discuss potential collaboration and how INERA can support your goals.');
      const location = encodeURIComponent('Google Meet');

      // Create a date for tomorrow at 10 AM, for example
      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 1);
      startDate.setHours(10, 0, 0, 0);

      const endDate = new Date(startDate.getTime() + 30 * 60000); // 30 minutes later

      const formatDate = (date: Date) => {
        return date.toISOString().replace(/-|:|\.\d+/g, '');
      };

      const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${details}&location=${location}&add=inerasoftware@gmail.com`;
      
      return calendarUrl;
    };
    setCalendarLink(generateGoogleCalendarLink());
  }, []);


  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
        {loiImage && (
          <div className="relative w-full h-[200px] md:h-[300px] mb-12">
            <Image
              src={loiImage.imageUrl}
              alt={loiImage.description}
              fill
              className="object-cover rounded-lg"
              data-ai-hint={loiImage.imageHint}
            />
             <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-lg">
            </div>
          </div>
        )}
        <Card className="shadow-none border-none bg-transparent">
          <CardContent className="text-center p-0">
            <h2 className="text-2xl md:text-3xl font-bold font-headline tracking-tight text-foreground mb-6">
              Letter of Intent
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-muted-foreground space-y-6">
              <p>
                At INERA Software, our mission is simple yet powerful: to make intelligence accessible for everyone. We are building the top leading autonomous BI operating system that transforms raw data into instant, actionable insights. With our Smart BI and Agentic AI solutions, we help organizations unlock growth, efficiency, and innovation—without the complexity of traditional tools.
              </p>
              <p>
                Our objective is not just about technology—it's about creating connections. We connect data with decision-making, companies with opportunities, and students with growth. By doing so, we empower businesses, institutions, and individuals to achieve more with clarity and confidence.
              </p>
              <p>
                With INERA Software, you don't need to be an expert to benefit from advanced intelligence. Our platform is designed to be intuitive, powerful, and future-ready—helping you see the bigger picture while focusing on what matters most.
              </p>
              <p>
                If our vision resonates with you, we'd love to explore how INERA can support your goals.
              </p>
            </div>
            <div className="mt-12">
              <Button asChild size="lg" className="text-lg font-bold py-6 px-12 h-auto" disabled={!calendarLink}>
                <Link href={calendarLink || '#'} target="_blank" rel="noopener noreferrer">
                  SCHEDULE A BUSINESS CALL WITH US
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
