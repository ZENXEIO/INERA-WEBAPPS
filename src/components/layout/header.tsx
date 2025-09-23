import Link from 'next/link';
import Image from 'next/image';
import { Menu, Mail, Phone, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Who We Are', href: '/#who-we-are' },
  { name: 'What We Do', href: '/#what-we-do' },
  { name: 'Letter Of Intent', href: '/letter-of-intent' },
  { name: 'Careers', href: '/careers' },
];

const contact = {
  email: 'inerasoftware@gmail.com',
  phone: '+917022866045',
};

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo.png" alt="INERA Logo" width={24} height={24} />
          <span className="font-bold font-headline">INERA SOFTWARE</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60 font-medium"
            >
              {link.name}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-foreground/80 text-foreground/60 font-medium focus:outline-none">
              Contact Us
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{contact.email}</span>
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={`tel:${contact.phone}`} className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{contact.phone}</span>
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <Image src="/logo.png" alt="INERA Logo" width={24} height={24} />
                <span className="font-bold font-headline">INERA SOFTWARE</span>
              </Link>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                 <div className="pt-4 border-t border-border/40">
                  <h3 className="text-lg font-medium text-foreground mb-2">Contact Us</h3>
                  <div className="flex flex-col space-y-3">
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                      <Mail className="h-5 w-5" />
                      <span>{contact.email}</span>
                    </a>
                    <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                      <Phone className="h-5 w-5" />
                      <span>{contact.phone}</span>
                    </a>
                  </div>
                 </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
