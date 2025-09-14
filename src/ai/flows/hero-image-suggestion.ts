'use server';

/**
 * @fileOverview Provides suggestions for improving the hero image on the homepage based on the context of other elements.
 *
 * - heroImageSuggestion - A function that generates hero image suggestions.
 * - HeroImageSuggestionInput - The input type for the heroImageSuggestion function.
 * - HeroImageSuggestionOutput - The return type for the heroImageSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HeroImageSuggestionInputSchema = z.object({
  companyBrand: z.string().describe('Description of the company brand.'),
  homepageElements: z.string().describe('Context of other homepage elements, such as text and other images.'),
});
export type HeroImageSuggestionInput = z.infer<typeof HeroImageSuggestionInputSchema>;

const HeroImageSuggestionOutputSchema = z.object({
  suggestion: z.string().describe('Suggestions for improving or better positioning the hero image.'),
});
export type HeroImageSuggestionOutput = z.infer<typeof HeroImageSuggestionOutputSchema>;

export async function heroImageSuggestion(input: HeroImageSuggestionInput): Promise<HeroImageSuggestionOutput> {
  return heroImageSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'heroImageSuggestionPrompt',
  input: {schema: HeroImageSuggestionInputSchema},
  output: {schema: HeroImageSuggestionOutputSchema},
  prompt: `You are an expert marketing consultant specializing in hero images for company homepages.

  Based on the company brand and the context of other homepage elements, suggest improvements or better positioning for the hero image to make the homepage visually appealing and effectively communicate the company's brand.

  Company Brand: {{{companyBrand}}}
  Homepage Elements: {{{homepageElements}}}

  Provide specific and actionable suggestions.
  `,
});

const heroImageSuggestionFlow = ai.defineFlow(
  {
    name: 'heroImageSuggestionFlow',
    inputSchema: HeroImageSuggestionInputSchema,
    outputSchema: HeroImageSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
