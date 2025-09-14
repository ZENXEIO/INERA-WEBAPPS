'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, Code, Rocket, Users, Award, TrendingUp, ArrowLeft, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

const benefits = [
    {
        title: 'Internship Certificate',
        description: 'Recognition of successful completion of the program.',
        icon: Award,
    },
    {
        title: 'Work Experience Certificate',
        description: 'Formal documentation of hands-on industry experience.',
        icon: Briefcase,
    },
    {
        title: 'Hands-on Technical Experience',
        description: 'Real-world exposure to projects, tools, and processes.',
        icon: Code,
    },
    {
        title: 'Networking & Mentorship',
        description: 'Guidance from experienced professionals and access to valuable networks.',
        icon: Users,
    },
    {
        title: 'Performance-Based Recommendation',
        description: 'Strong letters of recommendation for academic or professional pursuits.',
        icon: TrendingUp,
    },
];

const applyLink = "https://docs.google.com/forms/d/e/1FAIpQLSe5NNfFeDHy3rNOoZRjYmUdm0qEwenKR4uiY3r0qNvVESYrtQ/viewform?usp=sharing&ouid=114485084984523451640";


export function InternshipsSection() {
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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
              Internship Program
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Kickstart your career in technology with hands-on experience at INERA.
            </p>
          </div>

          <Card className="shadow-lg mb-12 bg-secondary/30">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-foreground text-center">
                Our Vision For Internship
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-4 text-lg text-center">
              <p>
                At INERA Software, our vision is to touch the lives of everyone associated with us—creating success, building wealth, and enhancing the overall quality of life. We believe that every individual has the potential to contribute to this vision.
              </p>
              <p>
                That’s why our Internship Program goes beyond academic scores and test results. While knowledge matters, we equally value character, mindset, and ambition. We provide hands-on learning, practical exposure, certifications, letters of recommendation, and real project experience to ensure that our interns grow into professionals who can create meaningful impact.
              </p>
               <p>
                Each internship is tailored on a case-to-case basis, with flexibility in part-time and full-time opportunities, ensuring both personal and professional growth.
              </p>
            </CardContent>
          </Card>
          
          <div className="space-y-16 mb-16">
            <Card className="shadow-lg overflow-hidden bg-secondary/30">
              <div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-foreground flex items-center gap-3">
                    <Briefcase className="w-7 h-7" />
                    What The Interns Do
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      The Internship Program at INERA Software is designed to provide interns with hands-on experience, practical exposure, and mentorship that accelerates their learning. While working on real-world projects, interns gain the opportunity to apply their knowledge, sharpen their skills, and develop innovative solutions. Our interns work under the guidance of experienced mentors who help them navigate challenges and shape their professional journey. Projects span across diverse domains, including:
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Technology Development:</strong> Building applications, dashboards, and prototypes.</li>
                      <li><strong>Business Research & Insights:</strong> Conducting market studies, competitive analysis, and generating data-driven insights.</li>
                      <li><strong>Innovation & Prototyping:</strong> Experimenting with AI concepts, data pipelines, and product ideation.</li>
                      <li><strong>Creative Work:</strong> Designing engaging content, social media campaigns, and visual communication assets.</li>
                      <li><strong>Customer Success & Operations:</strong> Supporting onboarding solutions, customer discovery, and HR operations.</li>
                    </ul>
                     <p>Through these projects, INERA interns not only gain technical and professional expertise but also the confidence to lead, innovate, and make meaningful contributions in the real world.</p>
                  </div>
                </CardContent>
              </div>
            </Card>
            
            <Card className="shadow-lg overflow-hidden bg-secondary/30">
              <div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-foreground flex items-center gap-3">
                    <Rocket className="w-7 h-7" />
                    The Internship Journey
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      At INERA Software, we understand that every student’s journey is unique, which is why each internship is tailored to match individual goals, interests, and strengths. Our Internship Program typically runs for a minimum of 2 months, offering guided learning and hands-on exposure to real-world projects.
                    </p>
                    <p>
                     Throughout the program, interns receive continuous mentorship and practical experience in their chosen fields. Depending on their performance and aspirations, many interns choose to extend their journey to 3–6 months, or even up to a year, to further strengthen their resumes for higher studies or professional careers.
                    </p>
                    <p>
                     To conclude the program, every intern undertakes a Capstone Project—a large-scale assignment that brings together the skills and knowledge they have gained. This project not only showcases their growth but also serves as a strong portfolio piece for future opportunities.
                    </p>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-foreground">
              Benefits
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
             At INERA Software, we believe in rewarding talent, effort, and growth. The internships are awarded to select individuals who not only demonstrate academic excellence but also showcase their skills through active contributions to projects. All internships are evaluated purely on performance and outcomes, ensuring fairness and merit-based recognition. Every INERA intern receives the following benefits:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
                <Card key={benefit.title} className="flex flex-col text-center items-center p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-xl bg-secondary/30">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <benefit.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </Card>
            ))}
          </div>
            <div className="mt-16 text-center">
                <h2 className="text-3xl font-bold font-headline tracking-tight text-foreground mb-4">
                Ready to Join Us?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                If you are passionate about AI/ Agentic-AI/ technology and eager to make an impact, we invite you to apply for our internship program.
                </p>
                <Button asChild size="lg">
                    <a href={applyLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-5 w-5" />
                        Apply for Internship
                    </a>
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
