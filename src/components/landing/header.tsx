import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block font-headline">
            ApexCloud
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="#consultation">Request a Consultation</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
