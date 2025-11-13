import Image from 'next/image';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const testimonials = [
  {
    quote: "ApexCloud's infrastructure has been a game-changer for our data processing pipeline. The performance and reliability are unmatched, allowing us to scale our operations seamlessly.",
    name: 'Jane Doe',
    title: 'CTO, Innovate Inc.',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl,
    logo: PlaceHolderImages.find(p => p.id === 'logo1')?.imageUrl,
    logoHint: PlaceHolderImages.find(p => p.id === 'logo1')?.imageHint
  },
  {
    quote: "The transition to ApexCloud was incredibly smooth. Their support team and managed services have freed up our engineering resources to focus on building our core product.",
    name: 'John Smith',
    title: 'CEO, QuantumLeap',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl,
    logo: PlaceHolderImages.find(p => p.id === 'logo2')?.imageUrl,
    logoHint: PlaceHolderImages.find(p => p.id === 'logo2')?.imageHint
  },
  {
    quote: "Security is our top priority, and ApexCloud's Cloud Armor has given us peace of mind. Their proactive threat detection and robust security posture are second to none.",
    name: 'Emily White',
    title: 'Head of Security, SecureBank',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl,
    logo: PlaceHolderImages.find(p => p.id === 'logo3')?.imageUrl,
    logoHint: PlaceHolderImages.find(p => p.id === 'logo3')?.imageHint
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Trusted by Industry Leaders</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear what our enterprise customers have to say about ApexCloud.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-4">
                  <Card className="h-full flex flex-col justify-between shadow-lg">
                    <CardContent className="pt-6 flex-grow">
                      <blockquote className="text-lg font-medium leading-relaxed">
                        "{testimonial.quote}"
                      </blockquote>
                    </CardContent>
                    <div className="p-6 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                      {testimonial.logo && (
                        <Image
                          src={testimonial.logo}
                          alt={`${testimonial.title} logo`}
                          width={100}
                          height={40}
                          className="object-contain"
                          data-ai-hint={testimonial.logoHint}
                        />
                      )}
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
