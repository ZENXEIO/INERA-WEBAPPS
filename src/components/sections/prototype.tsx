'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Lock, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { verifyPassword } from '@/app/actions';

const LOCKOUT_DURATION = 42 * 60 * 60 * 1000; // 42 hours in milliseconds
const MAX_ATTEMPTS = 3;
const LOCKOUT_KEY = 'prototype_lockout';
const ATTEMPTS_KEY = 'prototype_attempts';


export function PrototypeSection() {
  const protoImage = PlaceHolderImages.find(p => p.id === 'prototype-image');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  
  useEffect(() => {
    // This effect runs only on the client
    const savedAttempts = parseInt(localStorage.getItem(ATTEMPTS_KEY) || '0', 10);
    setAttempts(savedAttempts);

    const lockoutTimestamp = localStorage.getItem(LOCKOUT_KEY);
    if (lockoutTimestamp) {
      const remainingTime = parseInt(lockoutTimestamp, 10) - Date.now();
      if (remainingTime > 0) {
        setIsLocked(true);
        setLockoutTime(remainingTime);
      } else {
        localStorage.removeItem(LOCKOUT_KEY);
        localStorage.removeItem(ATTEMPTS_KEY);
      }
    }
  }, []);

  const prototypeLink = "https://inera-the-prototype.vercel.app/";

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
     if (isLocked) {
      setError('This feature is temporarily locked.');
      return;
    }

    setIsLoading(true);
    const isCorrect = await verifyPassword('prototype', password);
    setIsLoading(false);

    if (isCorrect) {
      setIsAuthenticated(true);
      setError('');
      localStorage.removeItem(ATTEMPTS_KEY);
      window.open(prototypeLink, '_blank', 'noopener,noreferrer');
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      localStorage.setItem(ATTEMPTS_KEY, newAttempts.toString());
      setError('Incorrect password. Please try again.');

      if (newAttempts >= MAX_ATTEMPTS) {
        const lockoutEndTime = Date.now() + LOCKOUT_DURATION;
        localStorage.setItem(LOCKOUT_KEY, lockoutEndTime.toString());
        setIsLocked(true);
        setLockoutTime(LOCKOUT_DURATION);
        setError('Too many failed attempts. This feature is locked for 42 hours.');
      }
    }
  };
  
  const formatTime = (ms: number) => {
    if (ms <= 0) return '0 hours';
    const hours = Math.ceil(ms / (1000 * 60 * 60));
    return `${hours} hour${hours > 1 ? 's' : ''}`;
  };


  return (
    <section id="prototype-section" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-foreground">
              Actionable Intelligence at Your Fingertips
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our interactive demo showcases how we transform complex business data into clear, actionable intelligence. Discover the future of business analytics today.
            </p>
            <div className="mt-8">
            {isAuthenticated ? (
                <Button asChild size="lg">
                  <a href={prototypeLink} target="_blank" rel="noopener noreferrer">
                    Launch Demo <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
            ) : (
                <div className="w-full bg-background/50 p-8 rounded-lg shadow-inner flex flex-col items-center justify-center border">
                    <Lock className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-4">This content is protected</h3>
                    
                    {isLocked && lockoutTime ? (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          Too many failed attempts. Please try again in {formatTime(lockoutTime)}.
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <form onSubmit={handlePasswordSubmit} className="w-full max-w-sm flex flex-col gap-4">
                          <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            className="text-center"
                            disabled={isLocked || isLoading}
                          />
                          <Button type="submit" disabled={isLocked || isLoading}>
                            {isLoading ? 'Verifying...' : 'Unlock Demo'}
                          </Button>
                          {error && !isLocked && (
                          <Alert variant="destructive" className="border-red-500/50 text-red-500 dark:border-red-500/50 dark:text-red-500">
                              <AlertCircle className="h-4 w-4 text-red-500 dark:text-red-500" />
                              <AlertDescription>{error} ({MAX_ATTEMPTS - attempts} attempts remaining)</AlertDescription>
                          </Alert>
                          )}
                      </form>
                    )}
                </div>
            )}
            </div>
          </div>
          <Card className="overflow-hidden shadow-2xl rounded-xl">
            <CardHeader className="p-0">
              <div className="bg-muted p-2 flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {protoImage && (
                <Image
                  src={protoImage.imageUrl}
                  alt={protoImage.description}
                  width={1200}
                  height={800}
                  className="object-cover w-full h-auto"
                  data-ai-hint={protoImage.imageHint}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
