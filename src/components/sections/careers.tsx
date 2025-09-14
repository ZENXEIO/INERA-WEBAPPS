import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, GraduationCap, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const careerOpportunities = [
  {
    title: 'Careers',
    description: 'Join our team of innovators and help us build the future of business intelligence.',
    icon: Briefcase,
    href: '/careers/apply',
    cta: 'Apply Now',
  },
  {
    title: 'Internships',
    description: 'Gain hands-on experience and kickstart your career. Our internship program offers a unique opportunity to learn from the best.',
    icon: GraduationCap,
    href: '/careers/internships',
    cta: 'Learn More',
  },
  {
    title: 'Referral Program',
    description: 'Know someone who would be a great fit? Refer them to us and earn a bonus if they are hired.',
    icon: Users,
    href: '/careers/referral',
    cta: 'Refer Now',
  },
];

export function CareersSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
            Join Our Team
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are always looking for passionate and talented individuals to join us on our mission.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {careerOpportunities.map((opportunity) => (
            <Card key={opportunity.title} className="flex flex-col text-center items-center transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl bg-secondary/30">
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <opportunity.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline mt-4">{opportunity.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{opportunity.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Button asChild>
                  <Link href={opportunity.href}>
                    {opportunity.cta} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
