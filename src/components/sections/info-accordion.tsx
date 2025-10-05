
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ChevronDown } from 'lucide-react';

export function InfoAccordion() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Accordion type="multiple" defaultValue={['mission', 'vision', 'who-we-are', 'what-we-do']} className="w-full">
          <AccordionItem value="mission" id="mission" className="scroll-mt-24 border-b">
            <AccordionTrigger className="text-2xl md:text-3xl font-bold font-headline tracking-tight text-foreground hover:no-underline">
              Our Mission
              <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-lg text-muted-foreground leading-relaxed">
              Our mission is to empower every business with intelligent and fully automated decision-making.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="vision" id="vision" className="scroll-mt-24 border-b">
            <AccordionTrigger className="text-2xl md:text-3xl font-bold font-headline tracking-tight text-foreground hover:no-underline">
              Our Vision
              <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-lg text-muted-foreground leading-relaxed">
             Our vision is to become the Top leading autonomous BI operating system, providing instant AI-powered intelligence and making insights universally accessible.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="who-we-are" id="who-we-are" className="scroll-mt-24 border-b">
            <AccordionTrigger className="text-2xl md:text-3xl font-bold font-headline tracking-tight text-foreground hover:no-underline">
              Who We Are
              <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-lg text-muted-foreground leading-relaxed space-y-4">
              <p>
                INERA Software is pioneering the future of business intelligence with a vision to create the world's leading autonomous BI operating system. Our goal is to democratize data by delivering instant, AI-powered insights that are accessible to everyone.
              </p>
              <p>
                We help organizations transform data into actionable insights through Smart BI and Agentic AI solutions, enabling smarter decisions and sustainable growth. But our impact goes beyond technology—we are built for the future, connecting students, companies, and communities to unlock opportunities, foster innovation, and create lasting success.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="what-we-do" id="what-we-do" className="scroll-mt-24 border-b-0">
            <AccordionTrigger className="text-2xl mdtext-3xl font-bold font-headline tracking-tight text-foreground hover:no-underline">
              What We Do
              <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-lg text-muted-foreground leading-relaxed">
              From the very beginning, INERA Software has been about building meaningful connections—between technology and people, between ideas and innovation, and between talent and opportunity. With our clients, our interns, and our communities, we foster growth and transformation. By connecting visionaries and changemakers, we are shaping the future—creating success, wealth, and a better quality of life for all associated with us.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
