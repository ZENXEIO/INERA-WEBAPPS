'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const referralLink = "https://forms.gle/3SxuwuDvgNrHTEM99";

export function ReferralProgram() {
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
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
            Do you know someone who would be a great fit for INERA?
          </h1>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
            <h2 className="font-headline text-2xl text-foreground">Candidate Referral Program</h2>
            <p>
              At INERA Software, we believe great talent knows great talent. That’s why we encourage you to refer friends, colleagues who have the right skills to join our growing team. We are continuously seeking skilled professionals across diverse fields, including IT and non-IT roles such as:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Information Technology</li>
              <li>Engineering</li>
              <li>Scientific & Research</li>
              <li>Professional & Managerial</li>
              <li>Legal & Compliance</li>
              <li>Human Resources</li>
              <li>Marketing & Creative</li>
              <li>Customer Experience & Support</li>
            </ul>

            <h3 className="font-headline text-xl text-foreground mt-6">Referral Bonus:</h3>
            <p>A successful referral can earn you a one-time bonus Of Rs. 100 when your candidate joins our team.</p>
            
            <h3 className="font-headline text-xl text-foreground mt-6">Referral Policy:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Eligibility:</strong> The referred candidate must not have been in contact with an INERA recruiter within the last 3 months.</li>
              <li><strong>Employment Duration:</strong> The referred candidate must complete 90 days of continuous employment before the referral bonus is awarded.</li>
            </ul>
            <p className="text-sm mt-4">
              <strong>Note:</strong> The referral bonus currently applies only within the Indian region. However, we welcome referrals globally, as we are always searching for exceptional talent.
            </p>
            <p className="text-sm">
              INERA Software reserves the right to update, modify, or discontinue this program at any time.
            </p>
            <p className="mt-6">
              For more details or to submit a referral, reach us at: <a href="mailto:careers@inerasoftware.com" className="text-primary hover:underline">careers@inerasoftware.com</a>
            </p>
          </div>
          <Card className="bg-secondary/30">
            <CardHeader>
              <CardTitle>Submit a Referral</CardTitle>
            </CardHeader>
            <CardContent>
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={referralLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Submit Referral
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
