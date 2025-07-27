"use client";

import Image from "next/image";
import { testimonials } from "@/lib/mock-data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollReveal } from "../ui/scroll-reveal";

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-center text-primary-foreground">
            Straight from the Source
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            Hear what our community has to say about their SoleRush experience.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-12">
           <Carousel
            opts={{
              align: "start",
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2">
                  <div className="p-4">
                    <Card className="bg-muted/30 border-border h-full flex flex-col">
                      <CardContent className="p-6 flex-grow flex flex-col justify-between">
                        <blockquote className="text-lg text-primary-foreground flex-grow">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="mt-6 flex items-center">
                          <Image
                            src={testimonial.avatarUrl}
                            alt={testimonial.author}
                            width={48}
                            height={48}
                            className="rounded-full"
                            data-ai-hint="person"
                          />
                          <div className="ml-4">
                            <p className="font-semibold font-headline text-primary-foreground">{testimonial.author}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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
