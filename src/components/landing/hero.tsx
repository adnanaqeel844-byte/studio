import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Power Your Enterprise with a New Breed of Cloud
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            ApexCloud delivers scalable, secure, and intelligent cloud infrastructure designed to accelerate innovation and drive growth for the modern enterprise.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#consultation">Request a Consultation</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#products">Explore Products</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
