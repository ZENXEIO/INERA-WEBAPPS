'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, AlertCircle } from 'lucide-react';
import { verifyPassword } from '@/app/actions';

const LOCKOUT_DURATION = 42 * 60 * 60 * 1000; // 42 hours in milliseconds
const MAX_ATTEMPTS = 3;
const LOCKOUT_KEY = 'video_lockout';
const ATTEMPTS_KEY = 'video_attempts';

export function VideoSection() {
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

  const englishVideoUrl = "https://drive.google.com/file/d/1Tzcr4MD2v1BVPd1R5wRdvkCcK4KVmEhQ/view?usp=sharing";
  const hindiVideoUrl = "https://drive.google.com/file/d/18Vvk-PZoGbwOya71bluTHNcaCVFICCse/view?usp=sharing";

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      setError('This feature is temporarily locked.');
      return;
    }

    setIsLoading(true);
    const isCorrect = await verifyPassword('video', password);
    setIsLoading(false);

    if (isCorrect) {
      setIsAuthenticated(true);
      setError('');
      localStorage.removeItem(ATTEMPTS_KEY);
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

  const handleLanguageSelect = (language: 'english' | 'hindi') => {
    const url = language === 'english' ? englishVideoUrl : hindiVideoUrl;
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  
  const formatTime = (ms: number) => {
    if (ms <= 0) return '0 hours';
    const hours = Math.ceil(ms / (1000 * 60 * 60));
    return `${hours} hour${hours > 1 ? 's' : ''}`;
  };

  const renderAuthentication = () => (
    <div className="w-full bg-secondary/50 p-8 rounded-lg shadow-inner flex flex-col items-center justify-center border">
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
            {isLoading ? 'Verifying...' : 'Unlock Video'}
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
  );

  const renderLanguageSelection = () => (
    <div className="w-full bg-secondary/50 p-8 rounded-lg shadow-inner flex flex-col items-center justify-center border">
      <h3 className="text-xl font-semibold mb-4 text-foreground">Select a language</h3>
      <div className="flex gap-4">
        <Button onClick={() => handleLanguageSelect('english')}>English</Button>
        <Button onClick={() => handleLanguageSelect('hindi')}>Hindi</Button>
      </div>
    </div>
  );

  return (
    <section id="video-section" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-foreground">
            Defining the Future of Business Intelligence
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            See how INERA is empowering businesses to navigate market complexity with confidence.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          {!isAuthenticated 
            ? renderAuthentication()
            : renderLanguageSelection()
          }
        </div>
      </div>
    </section>
  );
}
