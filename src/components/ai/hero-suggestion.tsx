'use client';

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getHeroSuggestion } from '@/app/actions';

export function HeroSuggestion() {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const homepageContext = `
    - Headline: "Intelligence at the speed of thought"
    - Subheading: "We provide AI-powered analytics and insights for the modern business landscape."
    - Call to Action Button: "Explore Our Platform"
    - Following sections: An embedded video about our mission, an interactive prototype of our product, and social media links.
  `;
  const companyBrand = "INERA provides cutting-edge business intelligence, leveraging agentic AI to deliver market insights and operational analytics. The brand projects speed, precision, reliability, and forward-thinking strategy.";

  const handleClick = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);
    setIsDialogOpen(true);

    const result = await getHeroSuggestion({
      companyBrand: companyBrand,
      homepageElements: homepageContext,
    });

    if (result.error) {
      setError(result.error);
    } else {
      setSuggestion(result.suggestion);
    }
    setIsLoading(false);
  };

  return (
    <>
      <Button onClick={handleClick} disabled={isLoading} variant="secondary">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Get AI Image Suggestions
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Hero Image Suggestion</DialogTitle>
            <DialogDescription>
              AI-powered recommendations to improve your hero image based on your page content.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {isLoading && (
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2">Analyzing...</span>
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {suggestion && <p className="text-sm text-muted-foreground">{suggestion}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
