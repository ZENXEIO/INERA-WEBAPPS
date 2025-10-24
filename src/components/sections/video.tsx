'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, AlertCircle } from 'lucide-react';

export function VideoSection() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const correctPassword = process.env.NEXT_PUBLIC_VIDEO_PASSWORD;
  const englishVideoUrl = "https://drive.google.com/file/d/1Tzcr4MD2v1BVPd1R5wRdvkCcK4KVmEhQ/view?usp=sharing";
  const hindiVideoUrl = "https://drive.google.com/file/d/18Vvk-PZoGbwOya71bluTHNcaCVFICCse/view?usp=sharing";

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  const handleLanguageSelect = (language: 'english' | 'hindi') => {
    const url = language === 'english' ? englishVideoUrl : hindiVideoUrl;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderAuthentication = () => (
    <div className="w-full bg-secondary/50 p-8 rounded-lg shadow-inner flex flex-col items-center justify-center border">
      <Lock className="w-12 h-12 text-primary mb-4" />
      <h3 className="text-xl font-semibold mb-4">This content is protected</h3>
      
      <form onSubmit={handlePasswordSubmit} className="w-full max-w-sm flex flex-col gap-4">
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="text-center"
        />
        <Button type="submit">Unlock Video</Button>
        {error && (
          <Alert variant="destructive" className="border-red-500/50 text-red-500 dark:border-red-500/50 dark:text-red-500">
              <AlertCircle className="h-4 w-4 text-red-500 dark:text-red-500" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </form>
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
