'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export function WelcomeScreen({ children }: { children: React.ReactNode }) {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    // Automatically hide the welcome screen after 5 seconds
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (showWelcome) {
    return (
      <div className="fixed inset-0 bg-background z-[100] flex flex-col items-center justify-center overflow-hidden animate-fade-out">
        <div className="flex flex-col items-center justify-center animate-logo-in">
          <Image src="/logo.png" alt="INERA Logo" width={120} height={120} />
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground mt-4 text-center">
            INERA SOFTWARE PVT. LTD.
          </h1>
          <p className="text-xl md:text-2xl font-headline text-foreground/80 mt-4 text-center animate-fade-in-delay">
            Intelligence at the speed of thought
          </p>
        </div>
        
        <style jsx>{`
          @keyframes logo-in {
            from { 
              opacity: 0; 
              transform: scale(0.8); 
            }
            to { 
              opacity: 1; 
              transform: scale(1); 
            }
          }
          .animate-logo-in {
            animation: logo-in 2s ease-out forwards;
          }

          @keyframes fade-in-delay {
            0% { opacity: 0; }
            50% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fade-in-delay {
            animation: fade-in-delay 2s ease-out forwards;
          }
          
          @keyframes fade-out {
            0%, 80% {
              opacity: 1;
            }
            100% {
              opacity: 0;
              visibility: hidden;
            }
          }
          .animate-fade-out {
            animation: fade-out 5s ease-in forwards;
          }
        `}</style>
      </div>
    );
  }

  return <>{children}</>;
}
