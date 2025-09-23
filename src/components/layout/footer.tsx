'use client';
import { Linkedin, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  
  return (
    <footer className="bg-secondary/30 border-t border-border/40">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between md:flex-row gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/logo.png" alt="INERA Logo" width={32} height={32} />
              <span className="text-xl font-bold">INERA SOFTWARE</span>
            </Link>
            <p className="text-center text-muted-foreground md:text-left max-w-xs">
              AI-powered analytics for the modern business landscape.
            </p>
          </div>
          <div className="flex justify-center space-x-6">
            <Link href="https://www.linkedin.com/company/quick-is-pvt-ltd/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="h-6 w-6" />
            </Link>
            <Link href="https://www.instagram.com/inera_software/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
              <span className="sr-only">Instagram</span>
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="https://x.com/inera_software?t=8XHNTsUP8UTiU9g5fpl96A&s=08" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
              <span className="sr-only">Twitter</span>
              <Twitter className="h-6 w-6" />
            </Link>
          </div>
        </div>
        {currentYear && (
          <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {currentYear} INERA Inc. All rights reserved.</p>
          </div>
        )}
      </div>
    </footer>
  );
}
