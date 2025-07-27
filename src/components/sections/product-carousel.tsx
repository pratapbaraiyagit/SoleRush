"use client";

import { shoes } from "@/lib/mock-data";
import { ProductCard } from "../ui/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ScrollReveal } from "../ui/scroll-reveal";

export function ProductCarousel() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-center text-primary-foreground">
            Trending Now
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            Check out the styles everyone is talking about. Freshly dropped and moving fast.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {shoes.map((shoe) => (
                <CarouselItem key={shoe.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <ProductCard shoe={shoe} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex"/>
            <CarouselNext className="hidden sm:flex"/>
          </Carousel>
        </ScrollReveal>
      </div>
    </section>
  );
}
